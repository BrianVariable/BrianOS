import { useRef, useState } from 'react';
import { Download, Pencil, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import type { AppDefinition, BrianOSConfig } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { exportConfigJson, sanitizeConfig } from '../../lib/persistence';
import AppIcon from '../../components/AppIcon';
import AppForm, { type AppFormValues } from './AppForm';

type Mode = { kind: 'list' } | { kind: 'add' } | { kind: 'edit'; app: AppDefinition };

export default function SettingsView() {
  const apps = useAppStore((s) => s.apps);
  const categories = useAppStore((s) => s.categories);
  const addApp = useAppStore((s) => s.addApp);
  const updateApp = useAppStore((s) => s.updateApp);
  const deleteApp = useAppStore((s) => s.deleteApp);
  const replaceConfig = useAppStore((s) => s.replaceConfig);
  const resetConfig = useAppStore((s) => s.resetConfig);

  const [mode, setMode] = useState<Mode>({ kind: 'list' });
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;

  const handleSubmit = (values: AppFormValues) => {
    if (mode.kind === 'edit') {
      updateApp(mode.app.id, values);
    } else {
      addApp(values);
    }
    setMode({ kind: 'list' });
  };

  const handleExport = () => {
    const config: BrianOSConfig = {
      version: useAppStore.getState().version,
      apps,
      categories,
      notes: useAppStore.getState().notes,
      quickLinks: useAppStore.getState().quickLinks,
    };
    const json = exportConfigJson(config);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'brianos-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const sanitized = sanitizeConfig(parsed);
        if (!sanitized || sanitized.apps.length === 0) {
          setImportError('That file did not contain a valid BrianOS configuration.');
          return;
        }
        replaceConfig(sanitized);
        setImportError('');
      } catch {
        setImportError('Could not read that file as JSON.');
      }
    };
    reader.readAsText(file);
  };

  if (mode.kind !== 'list') {
    return (
      <AppForm
        initial={mode.kind === 'edit' ? mode.app : undefined}
        onSubmit={handleSubmit}
        onCancel={() => setMode({ kind: 'list' })}
      />
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-accent-bright">Settings</h1>
        <button
          type="button"
          onClick={() => setMode({ kind: 'add' })}
          className="min-h-touch px-4 rounded-lg bg-accent-dim text-white flex items-center gap-2 active:opacity-80"
        >
          <Plus size={18} /> Add app
        </button>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Manage apps</h2>
        <ul className="space-y-2">
          {apps.map((app) => (
            <li
              key={app.id}
              className="tile-surface rounded-xl p-3 flex items-center gap-3"
            >
              <span
                className="flex items-center justify-center rounded-lg shrink-0"
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: app.color ? `${app.color}22` : '#243055',
                  border: `1px solid ${app.color ?? '#2a3763'}`,
                  color: '#e6ecff',
                }}
              >
                <AppIcon app={app} size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm text-[#e6ecff] truncate">{app.name}</div>
                <div className="text-xs text-[#7186bd] truncate">{categoryName(app.category)}</div>
              </div>
              <button
                type="button"
                onClick={() => setMode({ kind: 'edit', app })}
                aria-label={`Edit ${app.name}`}
                className="min-w-touch min-h-touch w-10 h-10 flex items-center justify-center text-accent-bright active:opacity-70"
              >
                <Pencil size={18} />
              </button>
              <button
                type="button"
                onClick={() => deleteApp(app.id)}
                aria-label={`Delete ${app.name}`}
                className="min-w-touch min-h-touch w-10 h-10 flex items-center justify-center text-[#c86b7a] active:opacity-70"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Backup & restore</h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-touch px-4 rounded-lg tile-surface text-[#e6ecff] flex items-center gap-2 active:opacity-70"
          >
            <Download size={18} /> Export config
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-touch px-4 rounded-lg tile-surface text-[#e6ecff] flex items-center gap-2 active:opacity-70"
          >
            <Upload size={18} /> Import config
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImportFile(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset BrianOS to default apps? This cannot be undone.')) {
                resetConfig();
              }
            }}
            className="min-h-touch px-4 rounded-lg tile-surface text-[#c86b7a] flex items-center gap-2 active:opacity-70"
          >
            <RotateCcw size={18} /> Reset to defaults
          </button>
        </div>
        {importError && <p className="text-xs text-red-400">{importError}</p>}
      </section>
    </div>
  );
}

import { useState, type FormEvent, type ReactNode } from 'react';
import type { AppDefinition, IconType } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { iconNames } from '../../lib/iconRegistry';
import { isSafeUrl } from '../../lib/persistence';
import AppIcon from '../../components/AppIcon';

export type AppFormValues = Omit<AppDefinition, 'order' | 'openCount' | 'createdAt' | 'lastOpened'>;

interface AppFormProps {
  initial?: AppDefinition;
  onSubmit: (values: AppFormValues) => void;
  onCancel: () => void;
}

const emptyValues = (categoryId: string): AppFormValues => ({
  id: '',
  name: '',
  description: '',
  url: '',
  iconType: 'lucide',
  icon: 'AppWindow',
  color: '#5b8cff',
  category: categoryId,
  favorite: false,
  embeddable: false,
});

export default function AppForm({ initial, onSubmit, onCancel }: AppFormProps) {
  const categories = useAppStore((s) => s.categories);
  const [values, setValues] = useState<AppFormValues>(
    initial ?? emptyValues(categories[0]?.id ?? 'work'),
  );
  const [error, setError] = useState('');

  const set = <K extends keyof AppFormValues>(key: K, value: AppFormValues[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const normalizedUrl = /^https?:\/\//i.test(values.url.trim())
      ? values.url.trim()
      : `https://${values.url.trim()}`;
    if (!values.name.trim()) {
      setError('Name is required.');
      return;
    }
    if (!isSafeUrl(normalizedUrl)) {
      setError('A valid http(s) URL is required.');
      return;
    }
    if (values.iconType === 'url' && !isSafeUrl(values.icon)) {
      setError('Image icon must be a valid http(s) URL.');
      return;
    }
    const id = initial?.id ?? `${values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    onSubmit({ ...values, id, url: normalizedUrl });
  };

  return (
    <form onSubmit={submit} className="tile-surface rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-3">
        <span
          className="flex items-center justify-center rounded-xl"
          style={{
            width: 44,
            height: 44,
            backgroundColor: values.color ? `${values.color}22` : '#243055',
            border: `1px solid ${values.color ?? '#2a3763'}`,
            color: '#e6ecff',
          }}
        >
          <AppIcon app={{ ...values, order: 0, openCount: 0, createdAt: 0 }} size={24} />
        </span>
        <h3 className="text-base font-semibold text-[#e6ecff]">
          {initial ? 'Edit app' : 'Add app'}
        </h3>
      </div>

      <Field label="Name">
        <input
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          className="ui-input"
        />
      </Field>

      <Field label="URL">
        <input
          value={values.url}
          onChange={(e) => set('url', e.target.value)}
          placeholder="example.com"
          inputMode="url"
          className="ui-input"
        />
      </Field>

      <Field label="Description">
        <input
          value={values.description ?? ''}
          onChange={(e) => set('description', e.target.value)}
          className="ui-input"
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Category">
          <select
            value={values.category}
            onChange={(e) => set('category', e.target.value)}
            className="ui-input"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Icon type">
          <select
            value={values.iconType}
            onChange={(e) => set('iconType', e.target.value as IconType)}
            className="ui-input"
          >
            <option value="lucide">Icon</option>
            <option value="emoji">Emoji</option>
            <option value="url">Image URL</option>
          </select>
        </Field>
      </div>

      <Field label="Icon">
        {values.iconType === 'lucide' ? (
          <select
            value={values.icon}
            onChange={(e) => set('icon', e.target.value)}
            className="ui-input"
          >
            {iconNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        ) : (
          <input
            value={values.icon}
            onChange={(e) => set('icon', e.target.value)}
            placeholder={values.iconType === 'emoji' ? '🚀' : 'https://…/icon.png'}
            className="ui-input"
          />
        )}
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Accent color">
          <input
            type="color"
            value={values.color ?? '#5b8cff'}
            onChange={(e) => set('color', e.target.value)}
            className="h-11 w-full rounded-lg bg-base-900 border border-edge"
          />
        </Field>
        <div className="flex flex-col justify-end gap-2">
          <label className="flex items-center gap-2 text-sm text-[#e6ecff]">
            <input
              type="checkbox"
              checked={values.favorite}
              onChange={(e) => set('favorite', e.target.checked)}
            />
            Favorite
          </label>
          <label className="flex items-center gap-2 text-sm text-[#e6ecff]">
            <input
              type="checkbox"
              checked={values.embeddable}
              onChange={(e) => set('embeddable', e.target.checked)}
            />
            Open inside app (if allowed)
          </label>
        </div>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          className="min-h-touch px-4 rounded-lg bg-accent-dim text-white active:opacity-80"
        >
          {initial ? 'Save' : 'Add'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-touch px-4 rounded-lg tile-surface text-[#9fb0e0] active:opacity-70"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wide text-[#9fb0e0] mb-1">{label}</span>
      {children}
    </label>
  );
}

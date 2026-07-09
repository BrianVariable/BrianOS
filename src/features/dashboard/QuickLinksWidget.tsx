import { useState, type FormEvent } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { isSafeUrl } from '../../lib/persistence';

export function QuickLinksWidget() {
  const quickLinks = useAppStore((s) => s.quickLinks);
  const addQuickLink = useAppStore((s) => s.addQuickLink);
  const removeQuickLink = useAppStore((s) => s.removeQuickLink);

  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const normalized = url.trim();
    const withScheme = /^https?:\/\//i.test(normalized) ? normalized : `https://${normalized}`;
    if (!label.trim() || !isSafeUrl(withScheme)) {
      setError('Enter a name and a valid http(s) URL.');
      return;
    }
    addQuickLink({ label: label.trim(), url: withScheme });
    setLabel('');
    setUrl('');
    setError('');
  };

  return (
    <section className="tile-surface rounded-2xl p-4">
      <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Quick Links</h2>

      <ul className="space-y-1 mb-3">
        {quickLinks.length === 0 && (
          <li className="text-sm text-[#7186bd]">No links yet.</li>
        )}
        {quickLinks.map((link) => (
          <li key={link.id} className="flex items-center justify-between gap-2">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-accent-bright truncate active:opacity-70"
            >
              <ExternalLink size={14} />
              <span className="truncate">{link.label}</span>
            </a>
            <button
              type="button"
              onClick={() => removeQuickLink(link.id)}
              aria-label={`Remove ${link.label}`}
              className="min-w-touch min-h-touch w-9 h-9 flex items-center justify-center text-[#7186bd] active:opacity-70"
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="space-y-2">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Name"
          className="w-full rounded-lg bg-base-900 border border-edge p-2 text-sm text-[#e6ecff] placeholder-[#5c6ea6] focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <div className="flex gap-2">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="example.com"
            inputMode="url"
            className="flex-1 rounded-lg bg-base-900 border border-edge p-2 text-sm text-[#e6ecff] placeholder-[#5c6ea6] focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            aria-label="Add link"
            className="min-w-touch min-h-touch w-11 h-11 flex items-center justify-center rounded-lg bg-accent-dim text-white active:opacity-80"
          >
            <Plus size={20} />
          </button>
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
      </form>
    </section>
  );
}

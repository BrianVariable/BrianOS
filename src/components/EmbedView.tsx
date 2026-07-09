import { ExternalLink, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { openExternal } from '../lib/launch';

/**
 * In-app viewer for apps flagged `embeddable`. Third-party sites that block
 * framing simply won't render here, so an "Open in new tab" escape hatch is
 * always available.
 */
export default function EmbedView() {
  const activeEmbedId = useAppStore((s) => s.activeEmbedId);
  const app = useAppStore((s) => s.apps.find((a) => a.id === s.activeEmbedId));
  const closeEmbed = useAppStore((s) => s.closeEmbed);

  if (!activeEmbedId || !app) return null;

  return (
    <div className="fixed inset-0 z-50 bg-base-900 flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 border-b border-edge bg-base-800">
        <span className="text-sm text-[#e6ecff] truncate">{app.name}</span>
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => openExternal(app)}
            aria-label="Open in new tab"
            className="min-w-touch min-h-touch w-11 h-11 flex items-center justify-center text-accent-bright active:opacity-70"
          >
            <ExternalLink size={20} />
          </button>
          <button
            type="button"
            onClick={closeEmbed}
            aria-label="Close"
            className="min-w-touch min-h-touch w-11 h-11 flex items-center justify-center text-[#e6ecff] active:opacity-70"
          >
            <X size={22} />
          </button>
        </div>
      </div>
      <iframe title={app.name} src={app.url} className="flex-1 w-full border-0 bg-white" />
    </div>
  );
}

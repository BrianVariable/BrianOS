import { useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import AppGrid from '../../components/AppGrid';

export interface SuggestedLink {
  label: string;
  url: string;
}

interface CommandCenterViewProps {
  title: string;
  subtitle: string;
  categoryId: string;
  suggested: SuggestedLink[];
}

/** Shared layout for the AI (FR-007) and Work (FR-008) command centers. */
export default function CommandCenterView({
  title,
  subtitle,
  categoryId,
  suggested,
}: CommandCenterViewProps) {
  const apps = useAppStore((s) => s.apps);
  const openApp = useAppStore((s) => s.openApp);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const centerApps = useMemo(
    () => apps.filter((a) => a.category === categoryId).sort((a, b) => a.order - b.order),
    [apps, categoryId],
  );

  return (
    <div className="space-y-6">
      <header className="tile-surface rounded-2xl p-4">
        <h1 className="text-xl font-semibold text-accent-bright">{title}</h1>
        <p className="text-sm text-[#9fb0e0]">{subtitle}</p>
      </header>

      <section>
        <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Apps</h2>
        <AppGrid apps={centerApps} onOpen={openApp} onToggleFavorite={toggleFavorite} />
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Suggested</h2>
        <ul className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {suggested.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tile-surface flex items-center justify-between rounded-xl px-4 min-h-touch-lg text-[#e6ecff] active:opacity-70"
              >
                <span className="text-sm">{link.label}</span>
                <ExternalLink size={16} className="text-accent-bright" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

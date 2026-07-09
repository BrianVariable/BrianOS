import { useMemo } from 'react';
import { ExternalLink } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { BigClock } from '../../components/Clock';
import AppGrid from '../../components/AppGrid';
import { NotesWidget } from './NotesWidget';
import { QuickLinksWidget } from './QuickLinksWidget';

export default function DashboardView() {
  const apps = useAppStore((s) => s.apps);
  const openApp = useAppStore((s) => s.openApp);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const favorites = useMemo(
    () => apps.filter((a) => a.favorite).sort((a, b) => a.order - b.order),
    [apps],
  );

  const recents = useMemo(
    () =>
      apps
        .filter((a) => a.lastOpened)
        .sort((a, b) => (b.lastOpened ?? 0) - (a.lastOpened ?? 0))
        .slice(0, 6),
    [apps],
  );

  return (
    <div className="space-y-6">
      <section className="tile-surface rounded-2xl p-5 flex items-center justify-between">
        <BigClock />
        <div className="text-right">
          <div className="text-lg font-semibold text-accent-bright">BrianOS</div>
          <div className="text-xs text-[#9fb0e0]">Command dashboard</div>
        </div>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Favorites</h2>
        <AppGrid
          apps={favorites}
          onOpen={openApp}
          onToggleFavorite={toggleFavorite}
          emptyLabel="Pin apps to see them here."
        />
      </section>

      {recents.length > 0 && (
        <section>
          <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">Recent</h2>
          <AppGrid apps={recents} onOpen={openApp} onToggleFavorite={toggleFavorite} />
        </section>
      )}

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <NotesWidget />
        <QuickLinksWidget />
      </div>

      <p className="flex items-center gap-1 text-xs text-[#7186bd]">
        <ExternalLink size={12} /> Most apps open in a new Safari tab.
      </p>
    </div>
  );
}

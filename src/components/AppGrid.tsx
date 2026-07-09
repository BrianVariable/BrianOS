import type { AppDefinition } from '../types';
import AppTile from './AppTile';

interface AppGridProps {
  apps: AppDefinition[];
  onOpen: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
  showFavoriteToggle?: boolean;
  emptyLabel?: string;
}

/**
 * Responsive tile grid. Uses CSS Grid (whose `gap` works on Safari 12, unlike
 * flexbox gap) for even spacing.
 */
export default function AppGrid({
  apps,
  onOpen,
  onToggleFavorite,
  showFavoriteToggle = true,
  emptyLabel = 'Nothing here yet.',
}: AppGridProps) {
  if (apps.length === 0) {
    return <p className="text-sm text-[#7186bd] py-4">{emptyLabel}</p>;
  }
  return (
    <div
      className="grid gap-3"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))' }}
    >
      {apps.map((app) => (
        <AppTile
          key={app.id}
          app={app}
          onOpen={onOpen}
          onToggleFavorite={onToggleFavorite}
          showFavoriteToggle={showFavoriteToggle}
        />
      ))}
    </div>
  );
}

import { Star } from 'lucide-react';
import type { AppDefinition } from '../types';
import AppIcon from './AppIcon';

interface AppTileProps {
  app: AppDefinition;
  onOpen: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
  showFavoriteToggle?: boolean;
}

export default function AppTile({
  app,
  onOpen,
  onToggleFavorite,
  showFavoriteToggle = true,
}: AppTileProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => onOpen(app.id)}
        className="tile-surface w-full min-h-touch-lg rounded-2xl p-3 text-left flex flex-col items-center justify-center active:opacity-80 focus:outline-none focus:ring-2 focus:ring-accent"
      >
        <span
          className="flex items-center justify-center rounded-xl mb-2"
          style={{
            width: 52,
            height: 52,
            color: '#e6ecff',
            backgroundColor: app.color ? `${app.color}22` : '#243055',
            border: `1px solid ${app.color ?? '#2a3763'}`,
          }}
        >
          <AppIcon app={app} size={28} />
        </span>
        <span className="text-sm text-center leading-tight text-[#e6ecff] line-clamp-2">
          {app.name}
        </span>
      </button>

      {showFavoriteToggle && onToggleFavorite && (
        <button
          type="button"
          onClick={() => onToggleFavorite(app.id)}
          aria-label={app.favorite ? `Unpin ${app.name}` : `Pin ${app.name}`}
          className="absolute top-1 right-1 min-w-touch min-h-touch w-9 h-9 flex items-center justify-center rounded-full text-accent-bright active:opacity-70 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <Star size={18} fill={app.favorite ? '#7aa2ff' : 'none'} />
        </button>
      )}
    </div>
  );
}

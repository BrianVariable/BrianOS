import { useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import AppGrid from '../../components/AppGrid';

export default function LauncherView() {
  const apps = useAppStore((s) => s.apps);
  const categories = useAppStore((s) => s.categories);
  const openApp = useAppStore((s) => s.openApp);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.order - b.order),
    [categories],
  );

  const visibleCategories =
    activeCategory === 'all'
      ? sortedCategories
      : sortedCategories.filter((c) => c.id === activeCategory);

  const appsFor = (categoryId: string) =>
    apps.filter((a) => a.category === categoryId).sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      {/* Category filter chips */}
      <div className="flex flex-wrap gap-2">
        <Chip
          label="All"
          active={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
        />
        {sortedCategories.map((c) => (
          <Chip
            key={c.id}
            label={c.name}
            active={activeCategory === c.id}
            onClick={() => setActiveCategory(c.id)}
          />
        ))}
      </div>

      {visibleCategories.map((c) => (
        <section key={c.id}>
          <h2 className="text-sm uppercase tracking-wide text-[#9fb0e0] mb-2">{c.name}</h2>
          <AppGrid
            apps={appsFor(c.id)}
            onOpen={openApp}
            onToggleFavorite={toggleFavorite}
            emptyLabel="No apps in this category."
          />
        </section>
      ))}
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-touch px-4 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent ${
        active
          ? 'bg-accent-dim text-white'
          : 'tile-surface text-[#9fb0e0] active:opacity-70'
      }`}
    >
      {label}
    </button>
  );
}

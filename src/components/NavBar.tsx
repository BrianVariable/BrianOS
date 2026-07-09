import { Cpu, Grid3x3, LayoutDashboard, Settings, Briefcase } from 'lucide-react';

export type ViewId = 'dashboard' | 'apps' | 'ai' | 'work' | 'settings';

interface NavItem {
  id: ViewId;
  label: string;
  Icon: typeof LayoutDashboard;
}

const items: NavItem[] = [
  { id: 'dashboard', label: 'Home', Icon: LayoutDashboard },
  { id: 'apps', label: 'Apps', Icon: Grid3x3 },
  { id: 'ai', label: 'AI', Icon: Cpu },
  { id: 'work', label: 'Work', Icon: Briefcase },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

interface NavBarProps {
  current: ViewId;
  onChange: (view: ViewId) => void;
}

export default function NavBar({ current, onChange }: NavBarProps) {
  return (
    <nav className="grid grid-cols-5 gap-1 bg-base-800 border-t border-edge px-1 py-1">
      {items.map(({ id, label, Icon }) => {
        const active = id === current;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-current={active ? 'page' : undefined}
            className={`min-h-touch-lg flex flex-col items-center justify-center rounded-xl py-1 focus:outline-none focus:ring-2 focus:ring-accent ${
              active ? 'bg-base-600 text-accent-bright' : 'text-[#9fb0e0] active:opacity-70'
            }`}
          >
            <Icon size={22} strokeWidth={1.75} />
            <span className="text-[11px] mt-0.5">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

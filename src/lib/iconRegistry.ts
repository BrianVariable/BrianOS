import {
  AppWindow,
  Bot,
  Boxes,
  Calendar,
  Cloud,
  Code,
  Compass,
  Database,
  Gamepad2,
  Gem,
  Github,
  Globe,
  Infinity as InfinityIcon,
  Image,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Music,
  Newspaper,
  Notebook,
  Rss,
  ShoppingCart,
  Sparkles,
  SquareKanban,
  Star,
  Terminal,
  Users,
  Video,
  Youtube,
  type LucideIcon,
} from 'lucide-react';

/**
 * Curated icon registry. Importing icons explicitly (rather than `import *`)
 * keeps the bundle small — important for the 1GB-RAM iPad.
 */
export const iconRegistry: Record<string, LucideIcon> = {
  AppWindow,
  Bot,
  Boxes,
  Calendar,
  Cloud,
  Code,
  Compass,
  Database,
  Gamepad2,
  Gem,
  Github,
  Globe,
  Infinity: InfinityIcon,
  Image,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Music,
  Newspaper,
  Notebook,
  Rss,
  ShoppingCart,
  Sparkles,
  SquareKanban,
  Star,
  Terminal,
  Users,
  Video,
  Youtube,
};

/** Names offered in the settings icon picker. */
export const iconNames: string[] = Object.keys(iconRegistry);

export function getLucideIcon(name: string): LucideIcon {
  return iconRegistry[name] ?? AppWindow;
}

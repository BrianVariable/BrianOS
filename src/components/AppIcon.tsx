import type { AppDefinition } from '../types';
import { getLucideIcon } from '../lib/iconRegistry';

interface AppIconProps {
  app: AppDefinition;
  size?: number;
}

/** Renders an app's icon based on its iconType (lucide | emoji | url). */
export default function AppIcon({ app, size = 28 }: AppIconProps) {
  if (app.iconType === 'emoji') {
    return (
      <span style={{ fontSize: size }} aria-hidden="true">
        {app.icon}
      </span>
    );
  }

  if (app.iconType === 'url') {
    return (
      <img
        src={app.icon}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: 'contain' }}
      />
    );
  }

  const Icon = getLucideIcon(app.icon);
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}

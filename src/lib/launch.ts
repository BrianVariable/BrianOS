import type { AppDefinition } from '../types';
import { isSafeUrl } from './persistence';

/**
 * Launch an app. Safari 12 in a standalone PWA cannot strip browser chrome
 * from third-party sites, and most target apps block iframe embedding, so the
 * default behaviour is to open a new tab. Embeddable apps are handled by the
 * in-app viewer (see EmbedView); this helper covers the new-tab path.
 */
export function openExternal(app: AppDefinition): void {
  if (!isSafeUrl(app.url)) return;
  // noopener/noreferrer prevents the opened page from accessing window.opener.
  window.open(app.url, '_blank', 'noopener,noreferrer');
}

import { useState } from 'react';
import NavBar, { type ViewId } from './components/NavBar';
import { Clock } from './components/Clock';
import EmbedView from './components/EmbedView';
import DashboardView from './features/dashboard/DashboardView';
import LauncherView from './features/launcher/LauncherView';
import CommandCenterView, {
  type SuggestedLink,
} from './features/commandcenter/CommandCenterView';
import SettingsView from './features/settings/SettingsView';

const aiLinks: SuggestedLink[] = [
  { label: 'ChatGPT', url: 'https://chat.openai.com/' },
  { label: 'Microsoft Copilot', url: 'https://copilot.microsoft.com/' },
  { label: 'Google Gemini', url: 'https://gemini.google.com/' },
  { label: 'Claude', url: 'https://claude.ai/' },
];

const workLinks: SuggestedLink[] = [
  { label: 'GitHub activity', url: 'https://github.com/dashboard' },
  { label: 'Microsoft Fabric', url: 'https://app.fabric.microsoft.com/' },
  { label: 'Azure Portal', url: 'https://portal.azure.com/' },
  { label: 'Teams', url: 'https://teams.microsoft.com/' },
  { label: 'Azure DevOps', url: 'https://dev.azure.com/' },
];

export default function App() {
  const [view, setView] = useState<ViewId>('dashboard');

  return (
    <div className="h-full flex flex-col bg-base-900">
      <header className="flex items-center justify-between px-4 py-2 border-b border-edge bg-base-800">
        <div className="text-lg font-bold text-accent-bright">BrianOS</div>
        <Clock />
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4">
        {view === 'dashboard' && <DashboardView />}
        {view === 'apps' && <LauncherView />}
        {view === 'ai' && (
          <CommandCenterView
            title="AI Command Center"
            subtitle="Assistants and agents"
            categoryId="ai"
            suggested={aiLinks}
          />
        )}
        {view === 'work' && (
          <CommandCenterView
            title="Work Command Center"
            subtitle="GitHub, Fabric, Azure & Teams"
            categoryId="work"
            suggested={workLinks}
          />
        )}
        {view === 'settings' && <SettingsView />}
      </main>

      <NavBar current={view} onChange={setView} />

      <EmbedView />
    </div>
  );
}

import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './app.css';
import { mount, go, type Route } from './ui/app';
import { shots } from './ui/shots';
import { openSearch } from './ui/screens/search';

const root = document.getElementById('root')!;
mount(root);
window.promita?.onMenu?.((m: string) => {
  if (m === 'shots') { void shots(); return; }
  const map: Record<string, Route> = { new: 'studio', import: 'library', export: 'library', update: 'settings', about: 'settings' };
  if (m === 'search') openSearch();
  else if (map[m]) go(map[m]!);
});

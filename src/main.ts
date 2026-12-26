import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './app.css';
import { mount } from './ui/app';
import { shots } from './ui/shots';
import { runAction } from './ui/menubar';

const root = document.getElementById('root')!;
mount(root);
window.promita?.onMenu?.((m: string) => {
  if (m === 'shots') { void shots(); return; }
  runAction(m);
});

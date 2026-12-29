import './components/library/fonts.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { kitTheme } from './components/library/theme';

if (window.location.pathname === '/')
  window.history.replaceState(null, '', '/instagram');

for (const [name, value] of Object.entries(kitTheme.colours)) {
  document.documentElement.style.setProperty(`--kit-${name}`, value);
}
document.documentElement.style.setProperty('--kit-font', kitTheme.fontFamily);
const rootEl = document.getElementById('root');
if (rootEl) {
  const root = createRoot(rootEl);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

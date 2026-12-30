import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { FLAVOURS, getFlavourIndexBySlug, themeToCssVars } from './data/flavours';
import './index.css';

// Sync initial CSS custom properties before first paint so both '/' and '/menu'
// render immediately with exact ground colours and zero flash.
if (typeof window !== 'undefined') {
  const path = window.location.pathname.replace(/\/+$/, '');
  const rootStyle = document.documentElement.style;
  if (path === '/menu') {
    rootStyle.setProperty('--theme-bg', '#1f0e08');
  } else {
    const initialIndex = getFlavourIndexBySlug(
      new URLSearchParams(window.location.search).get('flavour')
    );
    const initialVars = themeToCssVars(FLAVOURS[initialIndex].theme);
    for (const [key, value] of Object.entries(initialVars)) {
      rootStyle.setProperty(key, value);
    }
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

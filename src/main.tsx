import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { FLAVOURS, getFlavourIndexBySlug, themeToCssVars } from './data/flavours';
import './index.css';

// Sync initial hero flavour CSS custom properties before first paint (defaults to Red Velvet).
if (typeof window !== 'undefined') {
  const initialIndex = getFlavourIndexBySlug(
    new URLSearchParams(window.location.search).get('flavour')
  );
  const initialVars = themeToCssVars(FLAVOURS[initialIndex].theme);
  const rootStyle = document.documentElement.style;
  for (const [key, value] of Object.entries(initialVars)) {
    rootStyle.setProperty(key, value);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

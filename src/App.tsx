import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_FLAVOUR_INDEX,
  FLAVOURS,
  getFlavourIndexBySlug,
  themeToCssVars,
} from './data/flavours';
import { HeroShowcase } from './components/HeroShowcase';
import { MenuBookExperience } from './components/MenuBookExperience';

type AppRoute = 'home' | 'menu';

function resolveRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/menu' ? 'menu' : 'home';
}

function resolveInitialFlavourIndex(): number {
  if (typeof window === 'undefined') return DEFAULT_FLAVOUR_INDEX;
  return getFlavourIndexBySlug(new URLSearchParams(window.location.search).get('flavour'));
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(resolveRouteFromLocation);
  const [savedFlavourIndex, setSavedFlavourIndex] = useState<number>(resolveInitialFlavourIndex);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep root background & document title aligned with active view
  useEffect(() => {
    if (route === 'menu') {
      document.documentElement.style.setProperty('--theme-bg', '#1f0e08');
      document.title = 'Vini Cakes — The Cake Book';
    } else {
      const vars = themeToCssVars(FLAVOURS[savedFlavourIndex].theme);
      const rootStyle = document.documentElement.style;
      for (const [key, value] of Object.entries(vars)) {
        rootStyle.setProperty(key, value);
      }
      document.title = 'Vinee Cakes — Red Velvet & Signature Flavours';
    }
  }, [route, savedFlavourIndex]);

  const handleOpenMenu = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/menu') {
      window.history.pushState({ route: 'menu' }, '', '/menu');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setRoute('menu');
  }, []);

  const handleBackToShowcase = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({ route: 'home' }, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setRoute('home');
  }, []);

  if (route === 'menu') {
    return <MenuBookExperience onBackToShowcase={handleBackToShowcase} />;
  }

  return (
    <HeroShowcase
      initialFlavourIndex={savedFlavourIndex}
      onFlavourChange={setSavedFlavourIndex}
      onOpenMenu={handleOpenMenu}
    />
  );
}

export default App;

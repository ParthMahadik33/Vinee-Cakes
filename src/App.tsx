import { useEffect, useState } from 'react';
import { HeroShowcase } from './components/HeroShowcase';
import { MenuBookExperience } from './components/MenuBookExperience';

export function App() {
  const [isBookOpen, setIsBookOpen] = useState<boolean>(false);

  // If a visitor opens a deep link targeting #menu or legacy /menu, scroll smoothly to the inline menu section
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, '');
    const hash = window.location.hash;
    const params = new URLSearchParams(window.location.search);
    const wantsMenu =
      hash === '#menu' ||
      path === '/menu' ||
      params.get('open') === '1' ||
      params.has('spread') ||
      params.has('page');

    if (wantsMenu) {
      const menuEl = document.getElementById('menu');
      menuEl?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  return (
    <main className="relative w-full overflow-x-clip">
      <HeroShowcase isKeyboardPaused={isBookOpen} />
      <MenuBookExperience onBookOpenChange={setIsBookOpen} />
    </main>
  );
}

export default App;

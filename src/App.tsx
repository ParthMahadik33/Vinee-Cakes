import { useEffect, useState } from 'react';
import { HeroShowcase } from './components/HeroShowcase';
import { MenuBookExperience } from './components/MenuBookExperience';
import { ContactLocationSection } from './components/ContactLocationSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { NewYearOfferPopup } from './components/NewYearOfferPopup';

export function App() {
  const [isBookOpen, setIsBookOpen] = useState<boolean>(false);
  const [isPromoOpen, setIsPromoOpen] = useState<boolean>(false);

  // Support deep links targeting #menu, legacy /menu, or #contact on initial load
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, '');
    const hash = window.location.hash;
    const params = new URLSearchParams(window.location.search);

    if (hash === '#contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    const wantsMenu =
      hash === '#menu' ||
      path === '/menu' ||
      params.get('open') === '1' ||
      params.has('spread') ||
      params.has('page');

    if (wantsMenu) {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  return (
    <main className="relative w-full overflow-x-clip">
      <HeroShowcase isKeyboardPaused={isBookOpen || isPromoOpen} />
      <MenuBookExperience onBookOpenChange={setIsBookOpen} />
      <ContactLocationSection />
      <FloatingWhatsAppButton />
      <NewYearOfferPopup onOpenChange={setIsPromoOpen} />
    </main>
  );
}

export default App;

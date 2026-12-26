import { useEffect } from 'react';
import './phone.css';
import PhoneBar from './PhoneBar';
import PHero from './sections/PHero';
import PFilm from './sections/PFilm';
import Figure5Section from '@/sections/Figure5Section';
import RealWorldSection from '@/sections/RealWorldSection';
import SimulationsSection from '@/sections/SimulationsSection';
import PRecord from './sections/PRecord';
import { PFooter, PTeam } from './sections/PClosing';
import { goTo } from './chapters';

/** The phone mode: the same paper, laid out for a phone held upright. */
export default function PhoneApp() {
  // Font metrics can change the height of the chapters above a deep link.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) goTo(id, false);
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="p-root mx-auto max-w-[560px] overflow-x-clip bg-paper">
      <PhoneBar />
      <main>
        <PHero />
        <PFilm />
        <Figure5Section compact />
        <RealWorldSection />
        <SimulationsSection />
        <PRecord />
        <PTeam />
      </main>
      <PFooter />
    </div>
  );
}

import { Suspense, lazy, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TopNav from './sections/TopNav';
import Hero from './sections/Hero';
import FilmSection from './sections/FilmSection';
import Noise from './components/reactbits/Noise/Noise';
import GradualBlur from './components/reactbits/GradualBlur/GradualBlur';
import { useTheme } from './theme/ThemeProvider';
import { useMediaQuery, useReducedMotion } from './lib/hooks';

const PartClosing = lazy(() => import('./sections/parts/PartClosing'));

export default function App() {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const phone = !useMediaQuery('(min-width: 640px)');

  // Scroll-triggered text effects measure their positions when they mount. Web fonts, images and
  // the lazy parts below change the page's layout afterwards, so re-measure whenever it settles.
  useEffect(() => {
    // Defer until scrolling settles so layout changes can't interrupt a chapter jump.
    const refresh = () => ScrollTrigger.refresh(true);
    document.fonts?.ready.then(refresh);
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener('load', refresh);
    return () => {
      ro.disconnect();
      window.removeEventListener('load', refresh);
    };
  }, []);

  // honour a #hash in the URL once the lazy sections exist
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 40) {
        window.clearInterval(timer);
        el?.scrollIntoView();
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <TopNav />
      {/* film grain over the whole page; static when motion is reduced */}
      <Noise fixed zIndex={60} opacity={theme === 'dark' ? 0.045 : 0.03} fps={reduce ? 0 : 10} size={1.2} contrast={0.55} blendMode="overlay" />
      {/* progressive blur along the bottom edge of the viewport, gone at the end of the page */}
      <GradualBlur target="page" position="bottom" height={phone ? '2rem' : '4.5rem'} strength={phone ? 0.8 : 1.6} layers={phone ? 3 : 5} curve="bezier" exponential opacity={1} autoHide zIndex={45} />
      <main>
        <Hero />
        <FilmSection />
        <Suspense fallback={<div className="min-h-[300vh]" aria-hidden />}>
          <PartClosing />
        </Suspense>
      </main>
    </>
  );
}

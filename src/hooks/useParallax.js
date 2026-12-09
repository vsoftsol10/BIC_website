import { useEffect } from 'react';

// Same subtle scroll parallax as the prototype: the element drifts up to 9px (5px on tablets)
// opposite to the scroll. Off on phones and for "reduce motion".
export default function useParallax(elRef) {
  useEffect(() => {
    const el = elRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let queued = 0;
    const update = () => {
      queued = 0;
      if (window.innerWidth < 768) {
        el.style.translate = '';
        return;
      }
      const vh = window.innerHeight;
      const amp = window.innerWidth > 1099 ? 9 : 5;
      const r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -60 || r.top > vh + 60) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      el.style.translate = `0 ${(-p * amp).toFixed(2)}px`;
    };
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [elRef]);
}

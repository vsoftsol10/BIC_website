import { useEffect, useMemo, useRef } from 'react';

// Spring physics copied from the prototype: the leading edge of the pill is stiffer than
// the trailing edge, so the capsule stretches while it travels and settles with a small overshoot.
const K_LEAD = 430;
const K_TRAIL = 250;
const DAMPING = 0.78;

export default function useSlidingPill({ pillRef, stageRef, itemRefs, target }) {
  const targetRef = useRef(target);
  targetRef.current = target;

  const pill = useMemo(() => {
    const s = { l: 0, r: 0, vl: 0, vr: 0, tl: 0, tr: 0, dir: 1, raf: 0, last: 0, shown: false, init: false };
    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const edges = (i) => {
      const el = itemRefs.current[i];
      return el ? [el.offsetLeft, el.offsetLeft + el.offsetWidth] : null;
    };

    const apply = () => {
      if (!pillRef.current || !stageRef.current) return;
      pillRef.current.style.width = `${s.r - s.l}px`;
      pillRef.current.style.transform = `translate3d(${s.l}px,0,0)`;
      // the white label copy stays put while the pill slides over it
      stageRef.current.style.transform = `translate3d(${-s.l}px,0,0)`;
    };

    const tick = (now) => {
      s.raf = 0;
      const dt = Math.min(0.034, (now - s.last) / 1000);
      s.last = now;
      const kl = s.dir > 0 ? K_TRAIL : K_LEAD;
      const kr = s.dir > 0 ? K_LEAD : K_TRAIL;
      const n = 3;
      const h = dt / n;
      for (let i = 0; i < n; i += 1) {
        s.vl += (-kl * (s.l - s.tl) - 2 * DAMPING * Math.sqrt(kl) * s.vl) * h;
        s.l += s.vl * h;
        s.vr += (-kr * (s.r - s.tr) - 2 * DAMPING * Math.sqrt(kr) * s.vr) * h;
        s.r += s.vr * h;
      }
      if (s.r - s.l < 24) s.r = s.l + 24;
      if (
        Math.abs(s.l - s.tl) < 0.04 && Math.abs(s.r - s.tr) < 0.04 &&
        Math.abs(s.vl) < 0.3 && Math.abs(s.vr) < 0.3
      ) {
        s.l = s.tl; s.r = s.tr; s.vl = 0; s.vr = 0;
        apply();
        return;
      }
      apply();
      s.raf = requestAnimationFrame(tick);
    };

    const moveTo = (i, snap) => {
      const el = pillRef.current;
      if (!el) return;
      const e = i == null ? null : edges(i);
      if (!e) {
        s.shown = false;
        el.classList.remove('on');
        return;
      }
      const [l, r] = e;
      const was = s.shown && s.init;
      s.dir = l + r > s.tl + s.tr ? 1 : -1;
      s.tl = l; s.tr = r;
      s.shown = true;
      el.classList.add('on');
      if (snap || !was || reduced()) {
        s.l = l; s.r = r; s.vl = 0; s.vr = 0; s.init = true;
        cancelAnimationFrame(s.raf);
        s.raf = 0;
        apply();
        return;
      }
      if (!s.raf) {
        s.last = performance.now();
        s.raf = requestAnimationFrame(tick);
      }
    };

    return { moveTo, cancel: () => cancelAnimationFrame(s.raf) };
  }, [pillRef, stageRef, itemRefs]);

  // glide to the new target
  useEffect(() => {
    pill.moveTo(target, false);
  }, [pill, target]);

  // re-measure (no animation) after fonts load or when the window is resized
  useEffect(() => {
    const refit = () => pill.moveTo(targetRef.current, true);
    window.addEventListener('resize', refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    return () => {
      window.removeEventListener('resize', refit);
      pill.cancel();
    };
  }, [pill]);
}

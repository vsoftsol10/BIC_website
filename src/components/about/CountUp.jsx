import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts a stat up from 0, like the prototype: it waits until 60% of the number is on screen, pauses 0.65s,
// then counts for 1.7s with an ease-out curve (fast first, slow at the end).
// `value` is the text as written in the data, e.g. '100 +' or '50+': the number part is counted and the rest
// (' +', '+') stays as it is. The full final text is kept in the page (invisible) so the width never jumps while
// counting, and screen readers read the final value, not the numbers in between.
export default function CountUp({ value, delay = 650, duration = 1700 }) {
  const match = /^(\d+)(.*)$/.exec(String(value));
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';

  const ref = useRef(null);
  const [animate] = useState(() => !reducedMotion());
  const [shown, setShown] = useState(animate ? 0 : target);

  useEffect(() => {
    if (!animate || !match) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    let timer = 0;
    let raf = 0;
    const run = () => {
      timer = window.setTimeout(() => {
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / duration);
          setShown(Math.round(target * (1 - (1 - p) ** 3)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }, delay);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, target, delay, duration]);

  if (!match) return value;

  return (
    <span ref={ref} className="relative inline-block">
      {/* final text: keeps the width and is what screen readers read */}
      <span className="opacity-0">{value}</span>
      {/* the number that counts up, drawn on top */}
      <span className="absolute inset-0 text-center" aria-hidden="true">{shown}{suffix}</span>
    </span>
  );
}
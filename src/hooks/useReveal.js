import { useEffect, useRef, useState } from 'react';
import '../styles/reveal.css';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll-reveal like the prototype: the section starts hidden and animates in once,
// when it scrolls into view (8% above the bottom edge of the screen).
// Usage:  const { ref, className } = useReveal();   <section ref={ref} className={className}> ... </section>
// Inside, give each piece a class: rv-tile + rv-up | rv-fade | rv-clip-r | rv-clip-l | rv-clip-b
// Short bands (80px or less in the prototype) pass { early: true }: they start as soon as they touch the screen.
// and an optional delay: style={{ '--d': '0.11s' }}  (prototype uses 0s, .11s, .22s ... per tile)
export default function useReveal(extraClass = '', { early = false } = {}) {
  const ref = useRef(null);
  const [animate] = useState(() => !reducedMotion());
  const [inView, setInView] = useState(!animate);

  useEffect(() => {
    if (!animate) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: early ? '0px' : '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animate, early]);

  const className = ['rv', extraClass, animate ? 'is-anim' : '', inView ? 'is-in' : '']
    .filter(Boolean)
    .join(' ');
  return { ref, className };
}

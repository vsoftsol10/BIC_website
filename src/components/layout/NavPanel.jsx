import { useLayoutEffect, useRef } from 'react';

// Dropdown box under a nav item. Shifts left if it would run off the right edge of the screen.
export default function NavPanel({ className = '', children, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.left = '';
    const over = el.getBoundingClientRect().right - document.documentElement.clientWidth;
    if (over > 0) {
      el.style.left = `calc(var(--u) * 13.5 - ${Math.ceil(over)}px)`;
    }
  });

  return (
    <div ref={ref} className={`biz ${className}`} {...rest}>
      {children}
    </div>
  );
}

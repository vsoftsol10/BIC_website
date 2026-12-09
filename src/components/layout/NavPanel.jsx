import { useLayoutEffect, useRef } from 'react';
import { cn } from '../../utils/cn';

// Dropdown under a nav item. On phones/tablets it opens inline (accordion); on desktop it floats under the item
// and shifts left if it would run off the right edge of the screen.
export default function NavPanel({ className = '', children, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.left = '';
    if (window.innerWidth < 1024) return;
    const over = el.getBoundingClientRect().right - document.documentElement.clientWidth;
    if (over > 0) el.style.left = `calc(0.75rem - ${Math.ceil(over)}px)`;
  });

  return (
    <div
      ref={ref}
      className={cn(
        'flex w-full max-w-full flex-col border-t border-[#eee] bg-[#f6f9f2] text-base leading-[1.3]',
        'lg:absolute lg:top-[calc(100%-1px)] lg:left-3 lg:z-20 lg:w-max lg:max-w-screen lg:flex-row lg:rounded-sm lg:border lg:border-[#d9d9d9] lg:bg-white lg:text-[15px] lg:text-ink lg:shadow-[0_6px_18px_rgba(0,0,0,0.12)] xl:text-[17px]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

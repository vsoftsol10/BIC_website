import { useLayoutEffect, useRef } from 'react';
import { cn } from '../../utils/cn';

// Dropdown under a nav item. On phones/tablets it opens inline (accordion); on desktop it floats under the item
// as a rounded white card with a green top edge and a soft shadow, and shifts left if it would run off the
// right edge of the screen. The invisible strip above it (before:) keeps it open while the mouse crosses the gap.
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
        'lg:absolute lg:top-[calc(100%+10px)] lg:left-3 lg:z-20 lg:w-max lg:max-w-[calc(100vw-1.5rem)] lg:flex-row lg:animate-bzin',
        'lg:rounded-2xl lg:border lg:border-t-[3px] lg:border-[#e3eadb] lg:border-t-brand lg:bg-white lg:p-2 lg:text-[15px] lg:text-ink',
        'lg:shadow-[0_20px_50px_rgba(14,51,71,0.18)] xl:text-[16px]',
        "lg:before:absolute lg:before:inset-x-0 lg:before:-top-4 lg:before:h-4 lg:before:content-['']",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

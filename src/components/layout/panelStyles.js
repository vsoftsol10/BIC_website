import { cn } from '../../utils/cn';

// One link inside a dropdown (the `bz-i` marker class is used for arrow-key navigation).
// Phones/tablets: a full-width row. Desktop: a rounded row with a light green hover and a small arrow.
export const PANEL_LINK = cn(
  'bz-i group flex min-h-[46px] items-center justify-between gap-3 border-0 bg-transparent px-6 py-3 pl-10 text-left no-underline transition-colors',
  'hover:bg-black/5 focus-visible:bg-black/5 focus-visible:outline-0',
  'lg:min-h-0 lg:rounded-xl lg:px-3.5 lg:py-2.5 lg:whitespace-nowrap lg:hover:bg-[#f1f7e9] lg:hover:text-brand-dark lg:focus-visible:bg-[#f1f7e9] lg:focus-visible:text-brand-dark lg:focus-visible:ring-2 lg:focus-visible:ring-[#0a74c9]/60',
);
export const PANEL_LINK_ACTIVE = 'font-semibold text-brand-dark lg:bg-[#f1f7e9]';

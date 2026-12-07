// Index of each top-level nav item (must match the order in data/navLinks.js)
// 0 Home, 1 About us, 2 Business, 3 Solution, 4 Contact, 5 Project, 6 Career, 7 Blogs
const FROM_SOLUTION = new Set([
  '/business/land',
  '/business/rooftop',
  '/business/solar-epc',
  '/business/transmission',
]);

// Which nav item should rest "active" for the current URL.
// Same rule as the prototype: the 4 pages linked from the Solution page keep
// Solution highlighted when you arrive from it, otherwise Business is highlighted.
export function activeIndex(pathname, prev) {
  if (pathname === '/') return 0;
  if (pathname === '/about' || pathname === '/founder') return 1;
  if (pathname.startsWith('/business')) return FROM_SOLUTION.has(pathname) && prev === 3 ? 3 : 2;
  if (pathname === '/solution') return 3;
  if (pathname === '/contact') return 4;
  if (pathname === '/solar-projects' || pathname === '/wind-projects') return 5;
  if (pathname === '/career') return 6;
  if (pathname === '/blog') return 7;
  return null; // privacy, terms, 404: no active item
}

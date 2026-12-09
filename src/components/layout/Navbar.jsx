import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../../data/navLinks';
import { activeIndex } from '../../utils/navActive';
import useSlidingPill from '../../hooks/useSlidingPill';
import BusinessPanel from './BusinessPanel';
import SimplePanel from './SimplePanel';
import logo from '../../assets/images/logo.png';
import { cn } from '../../utils/cn';

// Tailwind class groups shared by the real links and the white copy inside the sliding pill,
// so both always line up exactly.
const NAV_TEXT = 'text-[17px] xl:text-[20px] 2xl:text-[23px] leading-[1.21] font-normal whitespace-nowrap antialiased';
const NAV_PAD = 'lg:px-2.5 xl:px-3 2xl:px-[15px]';
const NAV_GAP = 'lg:gap-3 xl:gap-4 2xl:gap-[21px]';
const ITEM = 'relative flex flex-col items-stretch border-t border-[#eee] lg:h-full lg:flex-row lg:items-center lg:border-0 [&:nth-child(2)]:border-t-0';
const LINK = cn(
  'relative z-[1] flex min-h-[52px] w-full cursor-pointer items-center justify-start rounded-none border-0 bg-transparent px-6 text-left text-[#06121c] no-underline',
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0a74c9]',
  'aria-[current=page]:font-semibold aria-[current=page]:text-brand-dark',
  'lg:h-full lg:min-h-0 lg:w-auto lg:rounded-[20px] lg:aria-[current=page]:font-normal lg:aria-[current=page]:text-[#06121c]',
  NAV_TEXT,
  NAV_PAD,
);
// small arrow on items that open a sub menu (phone / tablet only)
const CARET = "after:ml-auto after:size-2 after:rotate-45 after:border-b-2 after:border-r-2 after:border-current after:transition-transform after:content-[''] aria-expanded:after:-rotate-135 lg:after:hidden";
const BAR = 'absolute left-2.5 h-[2.5px] w-6 rounded-sm bg-navy transition-all duration-200';

const CLOSE_DELAY = 220; // ms the menu stays open after the mouse leaves

export default function Navbar() {
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const stageRef = useRef(null);
  const itemRefs = useRef([]);
  const closeTimer = useRef(0);
  const openedByHover = useRef(false);
  const focusFirst = useRef(false);

  const [active, setActive] = useState(() => activeIndex(pathname, null)); // page's own item
  const [hover, setHover] = useState(null); // item under the mouse
  const [focus, setFocus] = useState(null); // item focused with the keyboard
  const [menu, setMenu] = useState(null); // item whose dropdown is open
  const [mobileOpen, setMobileOpen] = useState(false); // hamburger menu (tablet / phone)

  // The pill goes to: hovered item > keyboard-focused item > open menu > current page
  const target = hover ?? focus ?? menu ?? active;
  useSlidingPill({ pillRef, stageRef, itemRefs, target });

  const closeMenu = useCallback(() => {
    clearTimeout(closeTimer.current);
    openedByHover.current = false;
    setMenu(null);
  }, []);

  const openMenu = (i, byHover) => {
    clearTimeout(closeTimer.current);
    openedByHover.current = byHover;
    setMenu(i);
  };

  // new page: update the resting item, clear hover/focus, close menus
  useEffect(() => {
    setActive((prev) => activeIndex(pathname, prev));
    setHover(null);
    setFocus(null);
    closeMenu();
    setMobileOpen(false);
  }, [pathname, closeMenu]);

  // outside click / Esc closes the open dropdown and the hamburger menu
  useEffect(() => {
    if (menu === null && !mobileOpen) return undefined;
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeMenu();
        setMobileOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeMenu();
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu, mobileOpen, closeMenu]);

  // leaving the phone/tablet layout (e.g. rotating a tablet) closes the hamburger menu
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const onChange = () => { if (mq.matches) setMobileOpen(false); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Mouse over the nav band: pick the item under the pointer; stay on the last one across the gaps.
  const onPointerMove = (e) => {
    if (e.pointerType === 'touch' || !navRef.current) return;
    const band = navRef.current.getBoundingClientRect();
    if (e.clientY < band.top || e.clientY > band.bottom) {
      if (hover !== null) setHover(null);
      return;
    }
    const i = itemRefs.current.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right;
    });
    if (i !== -1 && i !== hover) setHover(i);
  };

  // clicking a link to the page you are already on scrolls to the top
  const goTo = (e, to) => {
    if (to === pathname) {
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
    closeMenu();
    setMobileOpen(false);
  };

  // arrow-key navigation inside an open dropdown
  const onPanelKey = (e) => {
    const items = [...e.currentTarget.querySelectorAll('.bz-i')];
    const i = items.indexOf(document.activeElement);
    const n = items.length;
    const go = (k) => { e.preventDefault(); items[k].focus(); };
    if (e.key === 'ArrowDown') go((i + 1) % n);
    else if (e.key === 'ArrowUp') go((i - 1 + n) % n);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(n - 1);
  };

  const focusProps = (i) => ({
    onFocus: (e) => { if (e.target.matches(':focus-visible')) setFocus(i); },
    onBlur: () => setFocus((f) => (f === i ? null : f)),
  });

  // Panel mounts when a menu opens; after ArrowDown it focuses the first entry.
  const panelRef = (el) => {
    if (el && focusFirst.current) {
      focusFirst.current = false;
      const first = el.querySelector('.bz-i');
      if (first) first.focus();
    }
  };

  return (
    <header className="relative z-50 border-b border-[#ccc] bg-white" ref={headerRef}>
     <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between pl-4 pr-2.5 sm:h-[72px] sm:pl-5 sm:pr-4 lg:h-[84px] lg:justify-start lg:gap-6 lg:px-5 xl:h-[98px] xl:gap-10 xl:pl-1.5">
      <Link
        to="/"
        className="block flex-none leading-none"
        aria-label="BIC - Barani Infratech & Construction, Home"
        onClick={(e) => goTo(e, '/')}
      >
        <img className="block h-auto w-32 sm:w-[150px] lg:w-[170px] xl:w-[206px]" src={logo} alt="BIC - Barani Infratech & Construction" />
      </Link>

      <button
        type="button"
        className="relative block size-11 flex-none cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a74c9] lg:hidden"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        aria-controls="primary-nav"
        onClick={() => setMobileOpen((o) => !o)}
      >
        <span className={cn(BAR, mobileOpen ? 'top-[20.75px] rotate-45' : 'top-[13px]')} />
        <span className={cn(BAR, 'top-[20.75px]', mobileOpen && 'opacity-0')} />
        <span className={cn(BAR, mobileOpen ? 'top-[20.75px] -rotate-45' : 'top-[28.5px]')} />
      </button>

      <nav
        id="primary-nav"
        className={cn(
          'absolute inset-x-0 top-full max-h-[calc(100dvh-65px)] flex-col overflow-y-auto overscroll-contain border-b border-[#ccc] bg-white shadow-[0_12px_24px_rgba(0,0,0,0.12)]',
          'sm:max-h-[calc(100dvh-73px)]',
          'lg:relative lg:inset-auto lg:flex lg:h-12 lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:shadow-none',
          NAV_GAP,
          mobileOpen ? 'flex' : 'hidden',
        )}
        aria-label="Main"
        ref={navRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
      >
        {/* sliding orange pill (decorative). Inside it is a white copy of the labels. */}
        <div
          className="pointer-events-none absolute left-0 top-1 z-[2] hidden h-10 w-0 overflow-hidden rounded-full bg-orange opacity-0 transition-opacity duration-200 [contain:layout_paint] will-change-[transform,width] motion-reduce:transition-none lg:block [&.on]:opacity-100"
          ref={pillRef}
          aria-hidden="true"
        >
          <div className={cn('absolute -top-1 left-0 flex h-12 items-center will-change-transform', NAV_GAP)} ref={stageRef}>
            {navItems.map((item) => (
              <span key={item.label} className={cn('block text-white', NAV_TEXT, NAV_PAD)}>{item.label}</span>
            ))}
          </div>
        </div>

        {navItems.map((item, i) => {
          const hasMenu = item.type === 'business' || item.children;
          const isOpen = menu === i;

          if (!hasMenu) {
            return (
              <div className={ITEM} key={item.label} ref={(el) => { itemRefs.current[i] = el; }}>
                <Link
                  to={item.to}
                  className={cn('nav-link', LINK)}
                  aria-current={active === i && pathname === item.to ? 'page' : undefined}
                  onClick={(e) => goTo(e, item.to)}
                  {...focusProps(i)}
                >
                  {item.label}
                </Link>
              </div>
            );
          }

          return (
            <div
              className={ITEM}
              key={item.label}
              ref={(el) => { itemRefs.current[i] = el; }}
              // open on hover (mouse/pen only); touch opens by tap
              onPointerEnter={(e) => {
                if (e.pointerType === 'touch') return;
                clearTimeout(closeTimer.current);
                if (!isOpen) openMenu(i, true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'touch') return;
                clearTimeout(closeTimer.current);
                closeTimer.current = setTimeout(closeMenu, CLOSE_DELAY);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && isOpen) {
                  e.preventDefault();
                  closeMenu();
                  e.currentTarget.querySelector('.nav-link').focus();
                }
              }}
            >
              <button
                type="button"
                className={cn('nav-link', LINK, CARET)}
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-current={active === i ? 'page' : undefined}
                onClick={() => {
                  // a click right after a hover-open keeps the menu open
                  if (openedByHover.current && isOpen) { openedByHover.current = false; return; }
                  if (isOpen) closeMenu(); else openMenu(i, false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    focusFirst.current = true;
                    if (isOpen) { focusFirst.current = false; e.currentTarget.nextSibling?.querySelector('.bz-i')?.focus(); }
                    else openMenu(i, false);
                  }
                }}
                {...focusProps(i)}
              >
                {item.label}
              </button>

              {isOpen && (
                <div ref={panelRef}>
                  {item.type === 'business' ? (
                    <BusinessPanel onNavigate={goTo} onKeyDown={onPanelKey} />
                  ) : (
                    <SimplePanel label={item.label} items={item.children} onNavigate={goTo} onKeyDown={onPanelKey} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </nav>
     </div>
    </header>
  );
}
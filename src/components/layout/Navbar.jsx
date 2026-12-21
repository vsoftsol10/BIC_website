// import { useCallback, useEffect, useRef, useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { navItems } from '../../data/navLinks';
// import { activeIndex } from '../../utils/navActive';
// import useSlidingPill from '../../hooks/useSlidingPill';
// import BusinessPanel from './BusinessPanel';
// import SimplePanel from './SimplePanel';
// import TopBar from './TopBar';
// import { CONTACT } from '../../data/contact';
// import logo from '../../assets/images/logo.png';
// import { cn } from '../../utils/cn';

// // Tailwind class groups shared by the real links and the white copy inside the sliding pill,
// // so both always line up exactly.
// const NAV_TEXT = 'text-[17px] xl:text-[20px] 2xl:text-[23px] leading-[1.21] font-normal whitespace-nowrap antialiased';
// const NAV_PAD = 'lg:px-2.5 xl:px-3 2xl:px-[15px]';
// const NAV_GAP = 'lg:gap-3 xl:gap-4 2xl:gap-[21px]';
// const ITEM = 'relative flex flex-col items-stretch border-t border-[#eee] lg:h-full lg:flex-row lg:items-center lg:border-0 [&:nth-child(2)]:border-t-0';
// const LINK = cn(
//   'relative z-[1] flex min-h-[52px] w-full cursor-pointer items-center justify-start rounded-none border-0 bg-transparent px-6 text-left text-[#06121c] no-underline',
//   'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0a74c9]',
//   'aria-[current=page]:font-semibold aria-[current=page]:text-brand-dark',
//   'lg:h-full lg:min-h-0 lg:w-auto lg:rounded-[20px] lg:aria-[current=page]:font-normal lg:aria-[current=page]:text-[#06121c]',
//   NAV_TEXT,
//   NAV_PAD,
// );
// // small arrow on items that open a sub menu (phone / tablet only)
// const CARET = "after:ml-auto after:size-2 after:rotate-45 after:border-b-2 after:border-r-2 after:border-current after:transition-transform after:content-[''] aria-expanded:after:-rotate-135 lg:after:hidden";
// const BAR = 'absolute left-2.5 h-[2.5px] w-6 rounded-sm bg-navy transition-all duration-200';

// const CLOSE_DELAY = 220; // ms the menu stays open after the mouse leaves

// export default function Navbar() {
//   const { pathname } = useLocation();
//   const headerRef = useRef(null);
//   const navRef = useRef(null);
//   const pillRef = useRef(null);
//   const stageRef = useRef(null);
//   const itemRefs = useRef([]);
//   const closeTimer = useRef(0);
//   const openedByHover = useRef(false);
//   const focusFirst = useRef(false);

//   const [active, setActive] = useState(() => activeIndex(pathname, null)); // page's own item
//   const [hover, setHover] = useState(null); // item under the mouse
//   const [focus, setFocus] = useState(null); // item focused with the keyboard
//   const [menu, setMenu] = useState(null); // item whose dropdown is open
//   const [mobileOpen, setMobileOpen] = useState(false); // hamburger menu (tablet / phone)
//   // page scrolled down: the bar gets shorter and turns to frosted glass (two thresholds so it never flickers)
//   const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 40);

//   // The pill goes to: hovered item > keyboard-focused item > open menu > current page
//   const target = hover ?? focus ?? menu ?? active;
//   useSlidingPill({ pillRef, stageRef, itemRefs, target });

//   const closeMenu = useCallback(() => {
//     clearTimeout(closeTimer.current);
//     openedByHover.current = false;
//     setMenu(null);
//   }, []);

//   const openMenu = (i, byHover) => {
//     clearTimeout(closeTimer.current);
//     openedByHover.current = byHover;
//     setMenu(i);
//   };

//   // new page: update the resting item, clear hover/focus, close menus
//   useEffect(() => {
//     setActive((prev) => activeIndex(pathname, prev));
//     setHover(null);
//     setFocus(null);
//     closeMenu();
//     setMobileOpen(false);
//   }, [pathname, closeMenu]);

//   // outside click / Esc closes the open dropdown and the hamburger menu
//   useEffect(() => {
//     if (menu === null && !mobileOpen) return undefined;
//     const onDown = (e) => {
//       if (headerRef.current && !headerRef.current.contains(e.target)) {
//         closeMenu();
//         setMobileOpen(false);
//       }
//     };
//     const onKey = (e) => {
//       if (e.key === 'Escape') {
//         closeMenu();
//         setMobileOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', onDown);
//     document.addEventListener('touchstart', onDown, { passive: true });
//     document.addEventListener('keydown', onKey);
//     return () => {
//       document.removeEventListener('mousedown', onDown);
//       document.removeEventListener('touchstart', onDown);
//       document.removeEventListener('keydown', onKey);
//     };
//   }, [menu, mobileOpen, closeMenu]);

//   // leaving the phone/tablet layout (e.g. rotating a tablet) closes the hamburger menu
//   useEffect(() => {
//     const mq = window.matchMedia('(min-width: 1100px)');
//     const onChange = () => { if (mq.matches) setMobileOpen(false); };
//     mq.addEventListener('change', onChange);
//     return () => mq.removeEventListener('change', onChange);
//   }, []);

//   useEffect(() => () => clearTimeout(closeTimer.current), []);

//   useEffect(() => {
//     const onScroll = () => setScrolled((was) => (was ? window.scrollY > 8 : window.scrollY > 40));
//     window.addEventListener('scroll', onScroll, { passive: true });
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   // the page behind the open side menu does not scroll
//   useEffect(() => {
//     if (!mobileOpen) return undefined;
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     return () => { document.body.style.overflow = prev; };
//   }, [mobileOpen]);

//   // Mouse over the nav band: pick the item under the pointer; stay on the last one across the gaps.
//   const onPointerMove = (e) => {
//     if (e.pointerType === 'touch' || !navRef.current) return;
//     const band = navRef.current.getBoundingClientRect();
//     if (e.clientY < band.top || e.clientY > band.bottom) {
//       if (hover !== null) setHover(null);
//       return;
//     }
//     const i = itemRefs.current.findIndex((el) => {
//       const r = el.getBoundingClientRect();
//       return e.clientX >= r.left && e.clientX <= r.right;
//     });
//     if (i !== -1 && i !== hover) setHover(i);
//   };

//   // clicking a link to the page you are already on scrolls to the top
//   const goTo = (e, to) => {
//     if (to === pathname) {
//       e.preventDefault();
//       const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//       window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
//     }
//     closeMenu();
//     setMobileOpen(false);
//   };

//   // arrow-key navigation inside an open dropdown
//   const onPanelKey = (e) => {
//     const items = [...e.currentTarget.querySelectorAll('.bz-i')];
//     const i = items.indexOf(document.activeElement);
//     const n = items.length;
//     const go = (k) => { e.preventDefault(); items[k].focus(); };
//     if (e.key === 'ArrowDown') go((i + 1) % n);
//     else if (e.key === 'ArrowUp') go((i - 1 + n) % n);
//     else if (e.key === 'Home') go(0);
//     else if (e.key === 'End') go(n - 1);
//   };

//   const focusProps = (i) => ({
//     onFocus: (e) => { if (e.target.matches(':focus-visible')) setFocus(i); },
//     onBlur: () => setFocus((f) => (f === i ? null : f)),
//   });

//   // Panel mounts when a menu opens; after ArrowDown it focuses the first entry.
//   const panelRef = (el) => {
//     if (el && focusFirst.current) {
//       focusFirst.current = false;
//       const first = el.querySelector('.bz-i');
//       if (first) first.focus();
//     }
//   };

//   // the drawer starts right under the bar, so its top follows the bar's height
//   const drawerTop = scrolled ? 'top-[56px] sm:top-[64px]' : 'top-[64px] sm:top-[72px]';

//   return (
//     <>
//       <TopBar />
//       {/* The header keeps one fixed height so the page never jumps; only the bar inside it gets shorter on scroll.
//           Its empty lower part lets clicks through (pointer-events-none), the bar itself takes them. */}
//       <header className="pointer-events-none sticky top-0 z-50 h-16 sm:h-[72px] lg:h-[84px] xl:h-[98px]" ref={headerRef}>
//         <div className="pointer-events-auto relative">
//           {/* background layer: white at the top of the page, frosted glass once scrolled.
//               (The blur sits on its own layer, not on the header, so the fixed side menu is not affected.) */}
//           <div
//             aria-hidden="true"
//             className={cn(
//               'absolute inset-0 -z-[1] border-b transition-[background-color,box-shadow,border-color] duration-300 motion-reduce:transition-none',
//               scrolled ? 'border-[#e3e9ee] bg-white/85 shadow-[0_8px_28px_rgba(14,51,71,0.09)] backdrop-blur-lg' : 'border-[#ccc] bg-white',
//             )}
//           />
//           <div
//             className={cn(
//               'mx-auto flex max-w-[1440px] items-center justify-between pl-4 pr-2.5 transition-[height] duration-300 sm:pl-5 sm:pr-4 lg:justify-start lg:gap-6 lg:px-5 xl:gap-10 xl:pl-1.5 motion-reduce:transition-none',
//               scrolled ? 'h-14 sm:h-16 lg:h-[68px] xl:h-[72px]' : 'h-16 sm:h-[72px] lg:h-[84px] xl:h-[98px]',
//             )}
//           >
//             <Link
//               to="/"
//               className="block flex-none leading-none"
//               aria-label="BIC - Barani Infratech & Construction, Home"
//               onClick={(e) => goTo(e, '/')}
//             >
//               <img className={cn(
//                   'block h-auto w-32 origin-left transition-transform duration-300 sm:w-[150px] lg:w-[170px] xl:w-[206px] motion-reduce:transition-none',
//                   scrolled && 'scale-[0.85] xl:scale-[0.78]',
//                 )} src={logo} alt="BIC - Barani Infratech & Construction" />
//             </Link>

//             <button
//               type="button"
//               className="relative block size-11 flex-none cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a74c9] lg:hidden"
//               aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
//               aria-expanded={mobileOpen}
//               aria-controls="primary-nav"
//               onClick={() => setMobileOpen((o) => !o)}
//             >
//               <span className={cn(BAR, mobileOpen ? 'top-[20.75px] rotate-45' : 'top-[13px]')} />
//               <span className={cn(BAR, 'top-[20.75px]', mobileOpen && 'opacity-0')} />
//               <span className={cn(BAR, mobileOpen ? 'top-[20.75px] -rotate-45' : 'top-[28.5px]')} />
//             </button>

//             {/* phone / tablet: dark layer behind the side menu, tap it to close */}
//             <div
//               className={cn(
//                 'fixed inset-x-0 bottom-0 z-[1] bg-black/40 transition-opacity duration-300 lg:hidden motion-reduce:transition-none',
//                 drawerTop,
//                 mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
//               )}
//               onClick={() => setMobileOpen(false)}
//               aria-hidden="true"
//             />

//             <nav
//               id="primary-nav"
//               className={cn(
//                 // phone / tablet: side menu that slides in from the right, under the header bar
//                 'fixed bottom-0 right-0 z-[2] flex w-[min(88vw,380px)] flex-col overflow-y-auto overscroll-contain border-l border-[#ccc] bg-white shadow-[-12px_0_24px_rgba(0,0,0,0.12)]',
//                 drawerTop,
//                 'transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none',
//                 mobileOpen ? 'visible translate-x-0' : 'invisible translate-x-full',
//                 // desktop (lg+): normal horizontal menu in the header
//                 'lg:visible lg:relative lg:inset-auto lg:z-auto lg:flex lg:h-12 lg:w-auto lg:translate-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:shadow-none lg:transition-none',
//                 NAV_GAP,
//               )}
//               aria-label="Main"
//               ref={navRef}
//               onPointerMove={onPointerMove}
//               onPointerLeave={() => setHover(null)}
//             >
//               {/* sliding orange pill (decorative). Inside it is a white copy of the labels. */}
//               <div
//                 className="pointer-events-none absolute left-0 top-1 z-[2] hidden h-10 w-0 overflow-hidden rounded-full bg-orange opacity-0 transition-opacity duration-200 [contain:layout_paint] will-change-[transform,width] motion-reduce:transition-none lg:block [&.on]:opacity-100"
//                 ref={pillRef}
//                 aria-hidden="true"
//               >
//                 <div className={cn('absolute -top-1 left-0 flex h-12 items-center will-change-transform', NAV_GAP)} ref={stageRef}>
//                   {navItems.map((item) => (
//                     <span key={item.label} className={cn('block text-white', NAV_TEXT, NAV_PAD)}>{item.label}</span>
//                   ))}
//                 </div>
//               </div>

//               {navItems.map((item, i) => {
//                 const hasMenu = item.type === 'business' || item.children;
//                 const isOpen = menu === i;

//                 if (!hasMenu) {
//                   return (
//                     <div className={ITEM} key={item.label} ref={(el) => { itemRefs.current[i] = el; }}>
//                       <Link
//                         to={item.to}
//                         className={cn('nav-link', LINK)}
//                         aria-current={active === i && pathname === item.to ? 'page' : undefined}
//                         onClick={(e) => goTo(e, item.to)}
//                         {...focusProps(i)}
//                       >
//                         {item.label}
//                       </Link>
//                     </div>
//                   );
//                 }

//                 return (
//                   <div
//                     className={ITEM}
//                     key={item.label}
//                     ref={(el) => { itemRefs.current[i] = el; }}
//                     // open on hover (mouse/pen only); touch opens by tap
//                     onPointerEnter={(e) => {
//                       if (e.pointerType === 'touch') return;
//                       clearTimeout(closeTimer.current);
//                       if (!isOpen) openMenu(i, true);
//                     }}
//                     onPointerLeave={(e) => {
//                       if (e.pointerType === 'touch') return;
//                       clearTimeout(closeTimer.current);
//                       closeTimer.current = setTimeout(closeMenu, CLOSE_DELAY);
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === 'Escape' && isOpen) {
//                         e.preventDefault();
//                         closeMenu();
//                         e.currentTarget.querySelector('.nav-link').focus();
//                       }
//                     }}
//                   >
//                     <button
//                       type="button"
//                       className={cn('nav-link', LINK, CARET)}
//                       aria-haspopup="true"
//                       aria-expanded={isOpen}
//                       aria-current={active === i ? 'page' : undefined}
//                       onClick={() => {
//                         // a click right after a hover-open keeps the menu open
//                         if (openedByHover.current && isOpen) { openedByHover.current = false; return; }
//                         if (isOpen) closeMenu(); else openMenu(i, false);
//                       }}
//                       onKeyDown={(e) => {
//                         if (e.key === 'ArrowDown') {
//                           e.preventDefault();
//                           focusFirst.current = true;
//                           if (isOpen) { focusFirst.current = false; e.currentTarget.nextSibling?.querySelector('.bz-i')?.focus(); }
//                           else openMenu(i, false);
//                         }
//                       }}
//                       {...focusProps(i)}
//                     >
//                       {item.label}
//                     </button>

//                     {isOpen && (
//                       <div ref={panelRef}>
//                         {item.type === 'business' ? (
//                           <BusinessPanel onNavigate={goTo} onKeyDown={onPanelKey} />
//                         ) : (
//                           <SimplePanel label={item.label} items={item.children} onNavigate={goTo} onKeyDown={onPanelKey} />
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}

//               {/* phone / tablet: contact details at the bottom of the side menu */}
//               <div className="mt-auto flex flex-col gap-2.5 border-t border-[#eee] p-5 lg:hidden">
//                 <a href={CONTACT.phoneHref} className="text-[15px] text-[#06121c] no-underline">{CONTACT.phone}</a>
//                 <a href={`mailto:${CONTACT.email}`} className="text-[15px] break-all text-[#06121c] no-underline">{CONTACT.email}</a>
//               </div>
//             </nav>
//           </div>
//         </div>
//       </header>
//     </>
//   );
// }



import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../../data/navLinks';
import { activeIndex } from '../../utils/navActive';
import useSlidingPill from '../../hooks/useSlidingPill';
import BusinessPanel from './BusinessPanel';
import SimplePanel from './SimplePanel';
import TopBar from './TopBar';
import { CONTACT } from '../../data/contact';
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
  // page scrolled down: the bar gets shorter and turns to frosted glass (two thresholds so it never flickers)
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 40);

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

  useEffect(() => {
    const onScroll = () => setScrolled((was) => (was ? window.scrollY > 8 : window.scrollY > 40));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // the page behind the open side menu does not scroll
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [mobileOpen]);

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

  // the drawer starts right under the bar, so its top follows the bar's height
  const drawerTop = scrolled ? 'top-[56px] sm:top-[64px]' : 'top-[64px] sm:top-[72px]';

  return (
    <>
      <TopBar />
      {/* The header keeps one fixed height so the page never jumps; only the bar inside it gets shorter on scroll.
          Its empty lower part lets clicks through (pointer-events-none), the bar itself takes them. */}
      <header className="pointer-events-none sticky top-0 z-50 h-16 sm:h-[72px] lg:h-[84px] xl:h-[98px]" ref={headerRef}>
        <div className="pointer-events-auto relative">
          {/* background layer: white at the top of the page, frosted glass once scrolled.
              (The blur sits on its own layer, not on the header, so the fixed side menu is not affected.) */}
          <div
            aria-hidden="true"
            className={cn(
              'absolute inset-0 -z-[1] border-b transition-[background-color,box-shadow,border-color] duration-300 motion-reduce:transition-none',
              scrolled ? 'border-[#e3e9ee] bg-white/85 shadow-[0_8px_28px_rgba(14,51,71,0.09)] backdrop-blur-lg' : 'border-[#ccc] bg-white',
            )}
          />
          <div
            className={cn(
              'mx-auto flex max-w-[1440px] items-center justify-between pl-4 pr-2.5 transition-[height] duration-300 sm:pl-5 sm:pr-4 lg:justify-start lg:gap-6 lg:px-5 xl:gap-10 xl:pl-1.5 motion-reduce:transition-none',
              scrolled ? 'h-14 sm:h-16 lg:h-[68px] xl:h-[72px]' : 'h-16 sm:h-[72px] lg:h-[84px] xl:h-[98px]',
            )}
          >
            <Link
              to="/"
              className="block flex-none leading-none"
              aria-label="BIC - Barani Infratech & Construction, Home"
              onClick={(e) => goTo(e, '/')}
            >
              <img className={cn(
                  'block h-auto w-32 origin-left transition-transform duration-300 sm:w-[150px] lg:w-[170px] xl:w-[206px] motion-reduce:transition-none',
                  scrolled && 'scale-[0.85] xl:scale-[0.78]',
                )} src={logo} alt="BIC - Barani Infratech & Construction" />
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

            {/* phone / tablet: dark layer behind the side menu, tap it to close */}
            <div
              className={cn(
                'fixed inset-x-0 bottom-0 z-[1] bg-black/40 transition-opacity duration-300 lg:hidden motion-reduce:transition-none',
                drawerTop,
                mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
              )}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            <nav
              id="primary-nav"
              className={cn(
                // phone / tablet: side menu that slides in from the right, under the header bar
                'fixed bottom-0 right-0 z-[2] flex w-[min(88vw,380px)] flex-col overflow-y-auto overscroll-contain border-l border-[#ccc] bg-white shadow-[-12px_0_24px_rgba(0,0,0,0.12)]',
                drawerTop,
                'transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none',
                mobileOpen ? 'visible translate-x-0' : 'invisible translate-x-full',
                // desktop (lg+): normal horizontal menu in the header
                'lg:visible lg:relative lg:inset-auto lg:z-auto lg:flex lg:h-12 lg:w-auto lg:translate-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:shadow-none lg:transition-none',
                NAV_GAP,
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

              {/* phone / tablet: contact details at the bottom of the side menu */}
              <div className="mt-auto flex flex-col gap-2.5 border-t border-[#eee] p-5 lg:hidden">
                <a href={CONTACT.phoneHref} className="text-[15px] text-[#06121c] no-underline">{CONTACT.phone}</a>
                <a href="mailto:info@baraniinfratech.com" className="text-[15px] break-all text-[#06121c] no-underline">info@baraniinfratech.com</a>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../../data/navLinks';
import { activeIndex } from '../../utils/navActive';
import useSlidingPill from '../../hooks/useSlidingPill';
import BusinessPanel from './BusinessPanel';
import SimplePanel from './SimplePanel';
import logo from '../../assets/images/logo.png';
import '../../styles/navbar.css';

const CLOSE_DELAY = 220; // ms the menu stays open after the mouse leaves

export default function Navbar() {
  const { pathname } = useLocation();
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
  }, [pathname, closeMenu]);

  // outside click / Esc closes the open menu
  useEffect(() => {
    if (menu === null) return undefined;
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) closeMenu();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu, closeMenu]);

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
    <header className="navbar">
      <Link
        to="/"
        className="navbar__logo"
        aria-label="BIC - Barani Infratech & Construction, Home"
        onClick={(e) => goTo(e, '/')}
      >
        <img src={logo} alt="BIC - Barani Infratech & Construction" />
      </Link>

      <nav
        className="navbar__links"
        aria-label="Main"
        ref={navRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
      >
        {/* sliding orange pill (decorative). Inside it is a white copy of the labels. */}
        <div className="np" ref={pillRef} aria-hidden="true">
          <div className="np-s" ref={stageRef}>
            {navItems.map((item) => (
              <span key={item.label} className="np-l">{item.label}</span>
            ))}
          </div>
        </div>

        {navItems.map((item, i) => {
          const hasMenu = item.type === 'business' || item.children;
          const isOpen = menu === i;

          if (!hasMenu) {
            return (
              <div className="nav-item" key={item.label} ref={(el) => { itemRefs.current[i] = el; }}>
                <Link
                  to={item.to}
                  className="nav-link"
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
              className="nav-item"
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
                className="nav-link"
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
                <div ref={panelRef} className="nav-panel-wrap">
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
    </header>
  );
}

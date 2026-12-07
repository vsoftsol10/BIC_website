import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// A navbar button that opens a dropdown panel on hover (desktop),
// on tap/click (touch), and with the keyboard. Esc or an outside click closes it.
// `children` can be a function: children(close) so links can close the menu.
export default function NavMenu({ label, active, panelClassName = '', children }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const timer = useRef(null);
  const { pathname } = useLocation();

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  // Small delay so the menu doesn't flicker when the mouse moves from button to panel.
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 150);
  };
  const close = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  // Close after navigating to another page.
  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div
      className="nav-menu"
      ref={wrapRef}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => {
        if (!wrapRef.current.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={'navbar__link' + (active ? ' is-active' : '')}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={show}
      >
        {label}
      </button>
      {open && (
        <div className={'nav-menu__panel ' + panelClassName}>
          {typeof children === 'function' ? children(close) : children}
        </div>
      )}
    </div>
  );
}

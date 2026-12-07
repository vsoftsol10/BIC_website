import { Link, useLocation } from 'react-router-dom';
import NavPanel from './NavPanel';

// Used by "About us" and "Project": one column of links.
export default function SimplePanel({ label, items, onNavigate, onKeyDown }) {
  const { pathname } = useLocation();
  return (
    <NavPanel role="menu" aria-label={label} onKeyDown={onKeyDown}>
      <div className="biz-c">
        {items.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            role="menuitem"
            className={'bz-i' + (pathname === c.to ? ' on' : '')}
            aria-current={pathname === c.to ? 'page' : undefined}
            onClick={(e) => onNavigate(e, c.to)}
          >
            {c.label}
          </Link>
        ))}
      </div>
    </NavPanel>
  );
}

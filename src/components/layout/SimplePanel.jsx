import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import NavPanel from './NavPanel';
import { PANEL_ITEM } from './BusinessPanel';

// Used by "About us" and "Project": one column of links.
export default function SimplePanel({ label, items, onNavigate, onKeyDown }) {
  const { pathname } = useLocation();
  return (
    <NavPanel role="menu" aria-label={label} onKeyDown={onKeyDown}>
      <div className="flex flex-col py-1 lg:min-w-[110px] lg:py-1.5 xl:min-w-[170px]">
        {items.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            role="menuitem"
            className={cn(PANEL_ITEM, pathname === c.to && 'font-semibold text-green')}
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

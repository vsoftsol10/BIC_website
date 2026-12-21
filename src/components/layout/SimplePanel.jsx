import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import NavPanel from './NavPanel';
import PanelArrow from './PanelArrow';
import { PANEL_LINK, PANEL_LINK_ACTIVE } from './panelStyles';

// Used by "About us" and "Project": one column of links. On desktop each link also shows a short description
// (the `desc` text in data/navLinks.js); on phones/tablets only the label.
export default function SimplePanel({ label, items, onNavigate, onKeyDown }) {
  const { pathname } = useLocation();
  return (
    <NavPanel role="menu" aria-label={label} onKeyDown={onKeyDown}>
      <div className="flex flex-col py-1 lg:min-w-[270px] lg:gap-0.5 lg:py-0 xl:min-w-[300px]">
        {items.map((c) => {
          const current = pathname === c.to;
          return (
            <Link
              key={c.to}
              to={c.to}
              role="menuitem"
              className={cn(PANEL_LINK, current && PANEL_LINK_ACTIVE)}
              aria-current={current ? 'page' : undefined}
              onClick={(e) => onNavigate(e, c.to)}
            >
              <span className="flex flex-col gap-0.5">
                <span className="font-medium lg:font-[inherit]">{c.label}</span>
                {c.desc && <span className="hidden text-[13px] leading-snug font-normal text-[#66727a] lg:block">{c.desc}</span>}
              </span>
              <PanelArrow />
            </Link>
          );
        })}
      </div>
    </NavPanel>
  );
}

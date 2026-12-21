import { Link, useLocation } from 'react-router-dom';
import { businessMenu } from '../../data/navLinks';
import { cn } from '../../utils/cn';
import NavPanel from './NavPanel';
import PanelArrow from './PanelArrow';
import { PANEL_LINK, PANEL_LINK_ACTIVE } from './panelStyles';

// Business menu: every company (BIC, B Square, BSS, Ecotwist) and its options are visible at once, side by side
// in a card on desktop (2 columns on smaller laptops, 4 on wide screens) and stacked on phones/tablets.
// Nothing has to be clicked to reveal a second list. The content is in data/navLinks.js (`businessMenu`).
export default function BusinessPanel({ onNavigate, onKeyDown }) {
  const { pathname } = useLocation();

  return (
    <NavPanel onKeyDown={onKeyDown} className="lg:grid lg:min-w-[560px] lg:grid-cols-2 lg:gap-x-1 xl:min-w-[980px] xl:grid-cols-4">
      {businessMenu.map((c) => (
        <section
          key={c.name}
          aria-label={c.full}
          className="flex flex-col py-2 not-first:border-t not-first:border-[#e3e9dc] lg:rounded-xl lg:p-2 lg:not-first:border-t-0"
        >
          <div className="flex items-center gap-3 px-6 pt-1 pb-1 lg:px-3.5">
            <span className="grid size-9 flex-none place-items-center rounded-xl bg-gradient-to-br from-navy to-[#1f6a8c] text-[11px] font-bold tracking-wide text-white lg:size-10 lg:text-xs">
              {c.badge}
            </span>
            <div className="min-w-0">
              <h3 className="m-0 text-[15px] leading-tight font-semibold text-navy lg:text-base">{c.name}</h3>
              <p className="m-0 mt-0.5 text-[12.5px] leading-snug text-[#5d6b74]">{c.full}</p>
            </div>
          </div>
          <ul className="m-0 mt-1 flex list-none flex-col p-0 lg:mt-2 lg:gap-0.5">
            {c.items.map((o) => {
              const current = pathname === o.to;
              return (
                <li key={o.label}>
                  <Link
                    to={o.to}
                    className={cn(PANEL_LINK, 'pl-[4.5rem] lg:pl-3.5', current && PANEL_LINK_ACTIVE)}
                    aria-current={current ? 'page' : undefined}
                    onClick={(e) => onNavigate(e, o.to)}
                  >
                    {o.label}
                    <PanelArrow />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </NavPanel>
  );
}

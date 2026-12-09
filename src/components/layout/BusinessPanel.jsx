import { useState } from 'react';
import { Link } from 'react-router-dom';
import { businessMenu } from '../../data/navLinks';
import { cn } from '../../utils/cn';
import NavPanel from './NavPanel';

// shared look of one entry in a dropdown (the `bz-i` marker class is used for arrow-key navigation)
export const PANEL_ITEM =
  'bz-i flex min-h-[46px] cursor-pointer items-center border-0 bg-transparent px-6 py-3 pl-10 text-left whitespace-normal no-underline transition-colors hover:bg-black/5 focus-visible:bg-black/5 focus-visible:outline-0 lg:block lg:min-h-0 lg:px-4 lg:py-2 lg:whitespace-nowrap xl:px-5 xl:py-2.5';

// Left column: BIC / B Square / BSS / Ecotwist. Click one to show its options on the right.
export default function BusinessPanel({ onNavigate, onKeyDown }) {
  const [selected, setSelected] = useState(null);

  return (
    <NavPanel onKeyDown={onKeyDown}>
      <div className="flex flex-col py-1 lg:min-w-[110px] lg:py-1.5 xl:min-w-[170px]">
        {businessMenu.map((c, i) => (
          <button
            key={c.name}
            type="button"
            title={c.full}
            className={cn(PANEL_ITEM, selected === i && 'font-semibold text-green')}
            onClick={() => setSelected(i)}
          >
            {c.name}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className="flex animate-bzin flex-col border-t border-[#e3e9dc] bg-[#eef4e7] py-1 lg:min-w-[150px] lg:border-t-0 lg:border-l lg:border-[#e5e5e5] lg:bg-transparent lg:py-1.5 xl:min-w-[260px]">
          {businessMenu[selected].items.map((o) => (
            <Link key={o.label} to={o.to} className={cn(PANEL_ITEM, 'pl-14 lg:pl-4 xl:pl-5')} onClick={(e) => onNavigate(e, o.to)}>
              {o.label}
            </Link>
          ))}
        </div>
      )}
    </NavPanel>
  );
}

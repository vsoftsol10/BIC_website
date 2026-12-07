import { useState } from 'react';
import { Link } from 'react-router-dom';
import { businessMenu } from '../../data/navLinks';
import NavPanel from './NavPanel';

// Left column: BIC / B Square / BSS / Ecotwist. Click one to show its options on the right.
export default function BusinessPanel({ onNavigate, onKeyDown }) {
  const [selected, setSelected] = useState(null);

  return (
    <NavPanel onKeyDown={onKeyDown}>
      <div className="biz-c">
        {businessMenu.map((c, i) => (
          <button
            key={c.name}
            type="button"
            title={c.full}
            className={'bz-i' + (selected === i ? ' on' : '')}
            onClick={() => setSelected(i)}
          >
            {c.name}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className="biz-d">
          {businessMenu[selected].items.map((o) => (
            <Link key={o.label} to={o.to} className="bz-i" onClick={(e) => onNavigate(e, o.to)}>
              {o.label}
            </Link>
          ))}
        </div>
      )}
    </NavPanel>
  );
}

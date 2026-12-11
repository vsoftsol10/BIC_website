// Line icons for the Career page, drawn in a 24 x 24 box.
// Learn cards use the blue circle icons; jobs use the small pin icon.
const BLUE = '#2692e0';

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

function Sun() {
  return (
    <svg {...base} stroke={BLUE} strokeWidth="1.5" className="size-[42px]">
      <circle cx="12" cy="12" r="2" />
      <path d="M12 4.2V6M12 18V19.8M4.2 12H6M18 12H19.8M6.5 6.5L7.8 7.8M17.5 6.5L16.2 7.8M6.5 17.5L7.8 16.2M17.5 17.5L16.2 16.2" />
    </svg>
  );
}

function Tray() {
  return (
    <svg {...base} stroke={BLUE} strokeWidth="1.7" className="size-[42px]">
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <path d="M4 12.5H8.5C8.5 14 9.9 15 12 15C14.1 15 15.5 14 15.5 12.5H20" />
      <path d="M4 9H20" />
    </svg>
  );
}

function Leaf() {
  return (
    <svg {...base} stroke={BLUE} strokeWidth="1.8" className="size-[42px]">
      <path d="M18.5 5.5C12.5 5.3 5.5 7.6 5.5 13.2C5.5 16.6 7.7 19 10.8 19C16 19 18.8 14 18.5 5.5Z" />
      <path d="M8.8 16.8C9.8 13.3 12.4 10.2 15.4 8" strokeWidth="1.2" />
    </svg>
  );
}

const ICONS = { sun: Sun, tray: Tray, leaf: Leaf };

export default function CareerIcon({ name }) {
  const Icon = ICONS[name];
  return Icon ? <Icon /> : null;
}

export function PinIcon({ className = '' }) {
  return (
    <svg {...base} stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ClockIcon({ className = '' }) {
  return (
    <svg {...base} stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function BriefcaseIcon({ className = '' }) {
  return (
    <svg {...base} stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  );
}

export function ArrowIcon({ className = '' }) {
  return (
    <svg {...base} stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

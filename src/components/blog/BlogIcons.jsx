// The three line icons shown inside the orange circles of the Key Benefits cards.
// Drawn in a 90 x 90 box (same size as the circle) so they sit exactly like the prototype.
const ORANGE = '#ee6510';

const common = {
  viewBox: '0 0 90 90',
  fill: 'none',
  stroke: ORANGE,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

function Sun() {
  return (
    <svg {...common} strokeWidth="3">
      <circle cx="45" cy="45" r="6.4" />
      <path d="M45 26.2V29.4M45 60.6V63.8M26.2 45H29.4M60.6 45H63.8M32 32L34.3 34.3M58 32L55.7 34.3M32 58L34.3 55.7M58 58L55.7 55.7" />
    </svg>
  );
}

function Wallet() {
  return (
    <svg {...common} strokeWidth="3.4">
      <rect x="26.5" y="29.5" width="37" height="31" rx="4.5" />
      <path d="M26.5 38.5H63.5" />
      <path d="M26.5 46.5H38C38 50.5 41 53 45 53C49 53 52 50.5 52 46.5H63.5" />
    </svg>
  );
}

function Leaf() {
  return (
    <svg {...common} strokeWidth="3.6">
      <path d="M62.5 28.5C47.5 28 29 33.5 29 47.5C29 56 34.5 63 42.5 63C55.5 63 62.5 50 62.5 28.5Z" />
      <path d="M36.5 58.5C39 49.5 46 41 56 35" strokeWidth="1.8" />
    </svg>
  );
}

const ICONS = { sun: Sun, wallet: Wallet, leaf: Leaf };

export default function BlogIcon({ name }) {
  const Icon = ICONS[name];
  return Icon ? <Icon /> : null;
}

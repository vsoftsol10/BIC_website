// The four line icons shown inside the blue circles of the "Why Barani" cards.
// Drawn in a 90 x 90 box (same size as the circle) so they sit exactly like the prototype.
const BLUE = '#2090e0';
const FILL = '#d3e8fe';

const common = {
  viewBox: '0 0 90 90',
  fill: 'none',
  stroke: BLUE,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

function Tower() {
  return (
    <svg {...common} strokeWidth="1.9">
      <g transform="translate(0.3 0)">
      <circle cx="45" cy="39.5" r="5.4" fill={FILL} />
      <path d="M45 45V61.5" />
      <path d="M36.1 32.4A11.4 11.4 0 0 0 36.1 46.6" />
      <path d="M53.9 32.4A11.4 11.4 0 0 1 53.9 46.6" />
      <path d="M30.6 28.6A18.1 18.1 0 0 0 30.6 50.4" />
      <path d="M59.4 28.6A18.1 18.1 0 0 1 59.4 50.4" />
      </g>
    </svg>
  );
}

function Helmet() {
  return (
    <svg {...common} strokeWidth="1.9">
      <path
        d="M30.4 52.5C30.6 42.5 35.5 35 41.4 32.4C42.2 29.5 43.5 28.8 46 28.8C48.6 28.8 50 29.6 50.4 32.5C56.5 35 62.2 42.5 62.5 52.5Z"
        fill={FILL}
      />
      <path d="M41.3 33L40.3 52" />
      <path d="M50.4 33L52.9 52" />
      <rect x="27.8" y="52.5" width="37" height="8.6" rx="3.2" fill="#fff" />
    </svg>
  );
}

function Sun() {
  return (
    <svg {...common} strokeWidth="2.8">
      <g transform="translate(0.3 0)">
      <circle cx="45" cy="45" r="5.2" />
      <path d="M45 25.4V28.6M45 61.4V64.6M25.4 45H28.6M61.4 45H64.6M31 31L33.3 33.3M59 31L56.7 33.3M31 59L33.3 56.7M59 59L56.7 56.7" />
      </g>
    </svg>
  );
}

function Headset() {
  return (
    <svg {...common} strokeWidth="2.6">
      <path d="M36.5 48V38C36.5 32 40.5 28.8 46.3 28.8C52 28.8 56.1 32 56.1 38V48V50.5C56.1 54 54 56.2 51 56.6" />
      <path d="M36.5 38.8H35.1C32 38.8 29.4 41 29.4 44C29.4 47 32 49.2 35.1 49.2H36.5" />
      <path d="M56.1 38.8H57.5C60.6 38.8 63.2 41 63.2 44C63.2 47 60.6 49.2 57.5 49.2H56.1" />
      <circle cx="46.2" cy="57.6" r="4.2" />
    </svg>
  );
}

const ICONS = { tower: Tower, helmet: Helmet, sun: Sun, headset: Headset };

export default function WhyIcon({ name }) {
  const Icon = ICONS[name];
  return Icon ? <Icon /> : null;
}

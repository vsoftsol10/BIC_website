// Line icons for the Rooftop Solar service cards (24 x 24 box, drawn in the brand orange).
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#ff5c00',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
  className: 'size-[34px] xl:size-9',
};

const ICONS = {
  clipboard: (
    <svg {...base}>
      <rect x="4.5" y="5" width="15" height="16" rx="3" />
      <rect x="9" y="3" width="6" height="3.5" rx="1.2" />
      <path d="M8.5 12h.01M12 12h4M8.5 16h.01M12 16h4" />
    </svg>
  ),
  compass: (
    <svg {...base}>
      <circle cx="12" cy="4.2" r="1.4" />
      <path d="M11.2 5.4 5.5 19.5M12.8 5.4l5.7 14.1M8.2 14h7.6M3.5 20.5h17" />
    </svg>
  ),
  wrench: (
    <svg {...base}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  plug: (
    <svg {...base}>
      <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
      <path d="m2 22 3-3M7.5 13.5 10 11M10.5 16.5 13 14M18 3l-4 4h6l-4 4" />
    </svg>
  ),
  gear: (
    <svg {...base}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
};

export default function RooftopIcon({ name }) {
  return ICONS[name] || null;
}

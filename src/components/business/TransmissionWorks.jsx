import useReveal from '../../hooks/useReveal';

// Transmission page, second part: "Transmission" cards + "Substation & Switchyard Works" steps.
// Tablet/desktop (md+) uses the UI's proportions (UI screenshot = 607px wide): --u is "one UI pixel" (screen width / 607).
// Phones: cards stack, steps become a 2-column grid without connector lines.
// Animation (same as the other pages): every band rises and fades in when it scrolls into view;
// cards and steps follow one after another, 0.11s apart.

const ICONS = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  tray: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 13.5l4 3 4-3" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
  building: (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4" />
    </>
  ),
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  factory: (
    <>
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1M12 18h1M7 18h1" />
    </>
  ),
  plug: (
    <>
      <path d="M12 22v-5M9 8V2M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </>
  ),
  clipboard: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
};

// orange outlined circle with a line icon inside; the size comes from the className
function IconCircle({ name, className }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#ff5c00] bg-white ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-1/2"
        fill="none"
        stroke="#ff5c00"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        {ICONS[name]}
      </svg>
    </span>
  );
}

// one band that reveals itself when it scrolls into view
function Band({ early = false, className = '', children }) {
  const { ref, className: rv } = useReveal('', { early });
  return (
    <div ref={ref} className={`${rv} ${className}`}>
      {children}
    </div>
  );
}

const EYEBROW =
  'rv-tile rv-up text-center text-lg font-bold text-[#54871d] md:text-[length:calc(var(--u)*9.3)] md:leading-[1.2]';
const TITLE =
  'rv-tile rv-up mt-2 text-center text-xl leading-[1.3] font-medium text-[#09354f] md:mt-[calc(var(--u)*8.5)] md:text-[length:calc(var(--u)*13.8)]';

export default function TransmissionWorks({ works }) {
  const { substation } = works;

  return (
    <section
      className="w-full overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,2400px)/607)] sm:px-8 md:px-[calc(var(--u)*6.4)] md:pt-[calc(var(--u)*21)] md:pb-[calc(var(--u)*20)]"
      aria-labelledby="tx-works-title"
    >
      {/* Transmission: label + heading */}
      <Band early>
        <p className={EYEBROW}>{works.eyebrow}</p>
      </Band>
      <Band early>
        <h2 id="tx-works-title" className={TITLE} style={{ '--d': '0.11s' }}>
          {works.title}
        </h2>
      </Band>

      {/* three cards */}
      <Band className="mt-6 md:mt-[calc(var(--u)*16)]">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-[calc(var(--u)*9)]">
          {works.cards.map((card, i) => (
            <li
              key={card.title}
              className="rv-tile rv-up flex flex-col items-center rounded-xl border border-[#c4c4c4] bg-white px-4 py-6 text-center font-sans md:min-h-[calc(var(--u)*123)] md:rounded-[calc(var(--u)*5)] md:px-[calc(var(--u)*10)] md:pt-[calc(var(--u)*6.4)] md:pb-[calc(var(--u)*6)]"
              style={{ '--d': `${i * 0.11}s` }}
            >
              <IconCircle name={card.icon} className="size-14 md:size-[calc(var(--u)*37)]" />
              <h3 className="mt-4 text-base leading-[1.25] font-bold text-black md:mt-[calc(var(--u)*9)] md:text-[length:calc(var(--u)*8)]">
                {card.title}
              </h3>
              <div className="mt-2 flex flex-1 items-center md:mt-0">
                <p className="text-sm leading-[1.35] text-[#333] md:text-[length:calc(var(--u)*7.6)] md:leading-[calc(var(--u)*10.2)]">
                  {card.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      {/* Substation & Switchyard Works: label + heading */}
      <Band early className="mt-10 md:mt-[calc(var(--u)*16.5)]">
        <p className={EYEBROW}>{substation.eyebrow}</p>
      </Band>
      <Band early>
        <h2 className={TITLE} style={{ '--d': '0.11s' }}>
          {substation.title}
        </h2>
      </Band>

      {/* five steps with a thin line between the icons (tablet/desktop only) */}
      <Band className="mt-6 md:mt-[calc(var(--u)*16)]">
        <div className="relative">
          <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-5 md:gap-0">
            {substation.steps.map((step, i) => (
              <li
                key={step.label}
                className="rv-tile rv-up flex flex-col items-center justify-center text-center font-sans"
                style={{ '--d': `${i * 0.11}s` }}
              >
                <IconCircle name={step.icon} className="size-14 md:size-[calc(var(--u)*33)]" />
                <span className="mt-3 text-sm leading-[1.3] font-semibold text-black whitespace-pre-line md:mt-[calc(var(--u)*5)] md:text-[length:calc(var(--u)*7.8)] md:leading-[calc(var(--u)*10.2)]">
                  {step.label}
                </span>
              </li>
            ))}
          </ol>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
            {substation.steps.slice(0, -1).map((step, i) => (
              <span
                key={step.label}
                className="rv-tile rv-fade absolute h-px bg-[#3c3c3c]"
                style={{
                  left: `calc(${(i + 0.5) * 20}% + var(--u) * 22)`,
                  width: 'calc(20% - var(--u) * 44)',
                  top: 'calc(var(--u) * 18)',
                  '--d': `${0.3 + i * 0.11}s`,
                }}
              />
            ))}
          </div>
        </div>
      </Band>
    </section>
  );
}
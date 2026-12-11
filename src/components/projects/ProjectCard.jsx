import useReveal from '../../hooks/useReveal';

const ICON = 'mt-[3px] size-[15px] flex-none fill-none stroke-brand stroke-[1.8]';
const common = { viewBox: '0 0 24 24', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' };

const Person = () => (
  <svg {...common} className={ICON}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);
const Pin = () => (
  <svg {...common} className={ICON}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const Bolt = () => (
  <svg {...common} className={`${ICON} !fill-brand`}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
  </svg>
);
const Calendar = () => (
  <svg {...common} className={ICON}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

// One project: photo with two cut corners (like the prototype), name, client, place, size and years.
// Details are a description list with hidden labels, so screen readers and search engines get "Client: ...".
// Animation (same as the prototype): rises and fades in once; in each row the cards follow one another
// (0 / .11 / .22 / .33 s), using the column count of the current screen (1 / 2 / 3 / 4 columns).
export default function ProjectCard({ project, image, index, alt }) {
  const { ref, className } = useReveal();
  const rows = [
    { label: 'Client', value: project.client, icon: <Person /> },
    { label: 'Location', value: project.location, icon: <Pin /> },
    { label: 'Capacity', value: project.capacity, icon: <Bolt /> },
    { label: 'Period', value: project.period, icon: <Calendar /> },
  ];

  return (
    <li
      ref={ref}
      className={`${className} flex [--d:0s] md:[--d:calc(var(--c2)*0.11s)] lg:[--d:calc(var(--c3)*0.11s)] xl:[--d:calc(var(--c4)*0.11s)]`}
      style={{ '--c2': index % 2, '--c3': index % 3, '--c4': index % 4 }}
    >
      <article className="rv-tile rv-up w-full">
        <img
          className="block aspect-[332/202] w-full rounded-[10px] object-cover [clip-path:polygon(14.5%_0,100%_0,100%_83%,85.8%_100%,0_100%,0_25%)]"
          src={image}
          width="329"
          height="199"
          loading="lazy"
          decoding="async"
          alt={alt}
        />
        <h3 className="mt-3 font-sans text-[17px] leading-snug font-semibold text-[#0e3347] xl:mt-[14px]">{project.title}</h3>
        <dl className="mt-3 flex flex-col gap-2 text-[14px] leading-snug text-[#555] xl:mt-3.5 xl:gap-[11px] xl:text-[13px]">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start gap-2">
              {r.icon}
              <dt className="sr-only">{r.label}</dt>
              <dd className="m-0">{r.value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </li>
  );
}

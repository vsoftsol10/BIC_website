import useReveal from '../../hooks/useReveal';
import { ABOUT_JOURNEY } from '../../data/about';

// "Our Journey": four cards (left, right, left, right) around a vertical line with four green ring markers.
// Tablet/desktop (md+): sizes are a share of the section width (cqw), so it keeps the UI's proportions.
// Phones: one column, the line and rings run down the left side.
//
// Animation (same as the prototype): the eyebrow and the heading rise in one after the other; then every row
// of the timeline starts on its OWN, when that row scrolls into view. Inside a row the order is:
// left card (0s) -> rings (0.11s) -> right card (0.22s).
const RING = 'block size-[28px] rounded-full border-[6px] border-[#77ae43] bg-white md:size-[4.3cqw] md:min-h-[24px] md:min-w-[24px] md:border-[0.9cqw]';

// Where each card sits on desktop (row, column) + the small offsets used in the UI.
const PLACE = [
  'md:col-start-1 md:row-start-1 md:ml-[1.6cqw]',
  'md:col-start-3 md:row-start-1 md:mt-[1.2cqw]',
  'md:col-start-1 md:row-start-2 md:ml-[1.6cqw] md:translate-x-[20%]',
  'md:col-start-3 md:row-start-2 md:mt-[0.3cqw] md:translate-x-[20%]',
];

// Start delay of each card inside its row: left card first, right card last (the rings sit between, at 0.11s).
const CARD_DELAY = ['0s', '0.22s', '0s', '0.22s'];

// An element that reveals itself when IT scrolls into view (so each row starts on its own).
function RevealSelf({ as: Tag = 'div', fade = false, className = '', ...props }) {
  const { ref, className: rv } = useReveal();
  return <Tag ref={ref} className={`${rv} rv-self${fade ? ' rv-self-fade' : ''} ${className}`} {...props} />;
}

export default function AboutJourney() {
  const { ref, className } = useReveal();

  return (
    <section className="w-full overflow-hidden bg-white font-sans" aria-labelledby="ab-journey-title">
      <div ref={ref} className={`${className} mx-auto max-w-[1440px] px-5 py-10 sm:px-8 md:px-[1.2%] md:py-[3cqw] @container`}>
        <div className="text-center">
          <p className="rv-tile rv-up text-base font-semibold text-[#77ae43] md:text-[max(14px,1.7cqw)]" style={{ '--d': '0s' }}>
            {ABOUT_JOURNEY.eyebrow}
          </p>
          <h2
            id="ab-journey-title"
            className="rv-tile rv-up mt-3 text-xl leading-snug font-semibold text-[#555] md:mt-[1.2cqw] md:text-[max(20px,2.4cqw)]"
            style={{ '--d': '0.11s' }}
          >
            {ABOUT_JOURNEY.title}
          </h2>
        </div>

        <div className="relative mt-8 flex flex-col gap-5 pl-12 md:mt-[3.6cqw] md:grid md:grid-cols-[1fr_8%_1fr] md:gap-y-[3.4cqw] md:pl-0">
          {/* the vertical line */}
          <span
            className="absolute top-4 bottom-4 left-[13px] w-[2px] bg-[#7a7a7a] md:top-[3.6cqw] md:bottom-[1.6cqw] md:left-[50%] md:-translate-x-1/2"
            aria-hidden="true"
          />

          {ABOUT_JOURNEY.items.map((it, i) => (
            <RevealSelf
              as="article"
              key={it.title}
              className={`relative w-full rounded-md border border-[#cfcfcf] bg-white px-4 py-5 md:w-[81%] md:px-[1.1cqw] md:py-[1.9cqw] ${PLACE[i]}`}
              style={{ '--d': CARD_DELAY[i] }}
            >
              {/* phone-only ring, beside the card */}
              <span className={`${RING} absolute top-5 -left-[46px] md:hidden`} aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#77ae43] md:text-[max(13px,1.6cqw)]">{it.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.4] text-[#333] md:mt-[1.2cqw] md:text-[max(12px,1.45cqw)] md:leading-[1.35]">{it.text}</p>
            </RevealSelf>
          ))}

          {/* desktop rings: two per row, in the middle column, on top of the line (fade in between the two cards) */}
          {[1, 2].map((row) => (
            <RevealSelf
              key={row}
              fade
              className="relative hidden md:col-start-2 md:flex md:flex-col md:items-center md:justify-between md:py-[0.8cqw]"
              style={{ gridRowStart: row, '--d': '0.11s' }}
              aria-hidden="true"
            >
              <span className={RING} />
              <span className={RING} />
            </RevealSelf>
          ))}
        </div>
      </div>
    </section>
  );
}
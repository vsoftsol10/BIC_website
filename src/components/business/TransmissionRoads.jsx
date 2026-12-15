import useReveal from '../../hooks/useReveal';

// Transmission page, fourth part: "Internal Roads & Compound Wall" heading and two cards side by side.
// Each card: rounded photo on the left, heading and a bulleted list on the right (centred vertically in the card).
// Tablet/desktop (md+) uses the UI's proportions (UI screenshot = 607px wide): --u is "one UI pixel" (screen width / 607).
// Phones: cards stack, photo first, then the text.
// Animation (same as the prototype): the heading and the cards rise and fade in as they scroll into view,
// the second card 0.11s after the first.

function Band({ early = false, className = '', children }) {
  const { ref, className: rv } = useReveal('', { early });
  return (
    <div ref={ref} className={`${rv} ${className}`}>
      {children}
    </div>
  );
}

export default function TransmissionRoads({ roads, images }) {
  return (
    <section
      className="w-full overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,2400px)/607)] sm:px-8 md:px-[calc(var(--u)*4.3)] md:pt-[calc(var(--u)*11)] md:pb-[calc(var(--u)*14)]"
      aria-labelledby="tx-roads-title"
    >
      <Band early>
        <h2
          id="tx-roads-title"
          className="rv-tile rv-up text-xl leading-[1.3] font-medium text-[#09354f] md:pl-[calc(var(--u)*1.5)] md:text-[length:calc(var(--u)*14.5)]"
        >
          {roads.title}
        </h2>
      </Band>

      <Band className="mt-5 md:mt-[calc(var(--u)*13.5)]">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-[calc(var(--u)*9)]">
          {roads.cards.map((card, i) => (
            <li
              key={card.title}
              className="rv-tile rv-up flex flex-col gap-4 rounded-xl border border-[#3d3d3d] bg-white p-3 font-sans md:min-h-[calc(var(--u)*92)] md:flex-row md:items-center md:gap-[calc(var(--u)*5)] md:rounded-[calc(var(--u)*6)] md:p-[calc(var(--u)*4)] md:pl-[calc(var(--u)*10)]"
              style={{ '--d': `${i * 0.11}s` }}
            >
              <img
                className="block aspect-[1.6] w-full rounded-xl object-cover md:w-[calc(var(--u)*135)] md:shrink-0 md:rounded-l-[calc(var(--u)*3)] md:rounded-r-[calc(var(--u)*14)]"
                src={images[i]}
                loading="lazy"
                decoding="async"
                alt={card.alt}
              />
              <div className="min-w-0">
                <h3 className="font-poppins text-lg leading-[1.2] font-semibold text-[#09354f] md:text-[length:calc(var(--u)*10.4)]">
                  {card.title}
                </h3>
                <ul className="mt-3 md:mt-[calc(var(--u)*6.5)]">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 text-sm leading-[1.4] text-[#333] before:absolute before:top-[0.7em] before:left-1 before:size-1 before:rounded-full before:bg-[#333] md:pl-[calc(var(--u)*7)] md:text-[length:calc(var(--u)*6.9)] md:leading-[calc(var(--u)*8.1)] md:before:top-[calc(var(--u)*4)] md:before:left-[calc(var(--u)*2)] md:before:size-[calc(var(--u)*2.2)] md:before:-translate-y-1/2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Band>
    </section>
  );
}
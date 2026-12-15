import useReveal from '../../hooks/useReveal';

// Transmission page, third part: "Construction" label + heading, then rows of text card + photo.
// A row has the photo on the left (default) or on the right (`photoRight`). The text card has an orange curved
// border on the side that faces the photo (right side when the photo is on the right, left side otherwise).
// The border is thick (3u) like the UI; because only one side has a border and the corners are rounded,
// the line naturally tapers to a point at the top and bottom.
// The slanted edge of each photo is part of the PNG itself.
// Tablet/desktop (md+) uses the UI's proportions (UI screenshot = 607px wide): --u is "one UI pixel" (screen width / 607).
// Phones: photo first, then the text with a thin orange line on its left.
// Animation (same as the prototype): the label, the heading and every row rise and fade in on their own as they scroll into view.

function Band({ early = false, className = '', children }) {
  const { ref, className: rv } = useReveal('', { early });
  return (
    <div ref={ref} className={`${rv} ${className}`}>
      {children}
    </div>
  );
}

function Row({ row, image, first }) {
  const right = row.photoRight;

  return (
    <Band className={first ? 'mt-6 md:mt-[calc(var(--u)*20)]' : 'mt-8 md:mt-[calc(var(--u)*17)]'}>
      <div
        className={`rv-tile rv-up grid grid-cols-1 items-stretch gap-5 md:gap-0 ${
          right ? 'md:grid-cols-[calc(var(--u)*211)_1fr]' : 'md:grid-cols-[1fr_calc(var(--u)*214)]'
        }`}
      >
        <img
          className={`block h-auto w-full ${right ? 'md:order-2' : ''}`}
          src={image}
          loading="lazy"
          decoding="async"
          alt={row.alt}
        />

        <div
          className={`flex flex-col border-l-2 border-[#f05a0a] pl-4 font-sans md:pt-[calc(var(--u)*11.6)] md:pb-[calc(var(--u)*8)] ${
            right
              ? 'md:order-1 md:rounded-r-[calc(var(--u)*22)] md:border-r-[length:calc(var(--u)*3)] md:border-l-0 md:pr-[calc(var(--u)*12)] md:pl-[calc(var(--u)*5.2)]'
              : 'md:rounded-l-[calc(var(--u)*22)] md:border-l-[length:calc(var(--u)*3)] md:pr-[calc(var(--u)*5.6)] md:pl-[calc(var(--u)*10.4)]'
          }`}
        >
          <h3 className="font-poppins text-lg leading-[1.2] font-semibold text-[#09354f] md:text-[length:calc(var(--u)*9.5)]">
            {row.title}
          </h3>
          <div className="mt-3 flex flex-1 items-center md:mt-[calc(var(--u)*6)]">
            <p className="text-sm leading-[1.4] text-[#333] md:text-[length:calc(var(--u)*7.6)] md:leading-[calc(var(--u)*10.2)]">
              {row.text}
            </p>
          </div>
        </div>
      </div>
    </Band>
  );
}

export default function TransmissionConstruction({ construction, images }) {
  return (
    <section
      className="w-full overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,2400px)/607)] sm:px-8 md:px-[calc(var(--u)*4.3)] md:pt-[calc(var(--u)*12)] md:pb-[calc(var(--u)*8)]"
      aria-labelledby="tx-construction-title"
    >
      <Band early>
        <p className="rv-tile rv-up text-center text-lg font-bold text-[#54871d] md:text-[length:calc(var(--u)*9.3)] md:leading-[1.2]">
          {construction.eyebrow}
        </p>
      </Band>
      <Band early>
        <h2
          id="tx-construction-title"
          className="rv-tile rv-up mt-2 text-center text-xl leading-[1.3] font-medium text-[#09354f] md:mt-[calc(var(--u)*8.5)] md:text-[length:calc(var(--u)*13.8)]"
          style={{ '--d': '0.11s' }}
        >
          {construction.title}
        </h2>
      </Band>

      {construction.rows.map((row, i) => (
        <Row key={row.title} row={row} image={images[i]} first={i === 0} />
      ))}
    </section>
  );
}
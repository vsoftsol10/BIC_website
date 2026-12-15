import useReveal from '../../hooks/useReveal';
import RooftopIcon from './RooftopIcons';

// "Industrial Rooftop Solar": green label, one-line heading and five service cards with orange outlines.
// Animation (same as the other B Square pages): the headings rise and fade in as soon as they show, then the cards
// rise one after the other (0 / .11 / .22 / .33 / .44 s).
// Phones: 1 column. Small tablets: 2. Tablets / small laptops: 3 (last two centred). Desktop (xl): 5 in a row.
export default function RooftopServices({ section }) {
  const { ref: headRef, className: headClass } = useReveal('', { early: true });
  const { ref: cardsRef, className: cardsClass } = useReveal();

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="rooftop-industrial-title">
      <div ref={headRef} className={headClass}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-8 text-center md:px-8 md:pt-10 xl:px-8 xl:pt-[4px]">
          <h2 id="rooftop-industrial-title" className="font-sora text-[20px] leading-tight font-bold text-[#7cb342] md:text-[22px]">
            {section.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] font-sora text-[20px] leading-snug text-[#09354f] md:text-[24px] xl:mt-[22px] xl:max-w-none xl:text-[27px] xl:leading-[36px]">
            {section.text}
          </p>
        </div>
      </div>

      <div ref={cardsRef} className={cardsClass}>
        <ul className="mx-auto mt-7 grid max-w-[1440px] list-none grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-6 xl:mt-[40px] xl:grid-cols-5 xl:gap-[25px]">
          {section.cards.map((c, i) => (
            <li
              key={c.title}
              className={`rv-tile rv-up flex sm:last:col-span-2 sm:last:mx-auto sm:last:w-[calc(50%-0.5rem)] lg:col-span-2 lg:last:col-span-2 lg:last:mx-0 lg:last:w-auto xl:col-span-1 xl:last:col-span-1 ${
                i === 3 ? 'lg:col-start-2 xl:col-start-auto' : ''
              }`}
              style={{ '--d': `${(i * 0.11).toFixed(2)}s` }}
            >
              <article className="flex w-full flex-col items-center rounded border-2 border-[#ff5c00] bg-white px-3 pt-5 pb-5 text-center xl:min-h-[181px] xl:px-[3px] xl:pt-[7px] xl:pb-[6px]">
                <span className="flex size-[72px] flex-none items-center justify-center rounded-full border-2 border-[#ff5c00] xl:size-[76px]">
                  <RooftopIcon name={c.icon} />
                </span>
                <h3 className="mt-4 text-[16px] leading-snug font-semibold text-[#09354f] xl:mt-[26px] xl:text-[13.5px] xl:leading-tight xl:tracking-[-0.015em]">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.35] font-medium text-[#4a4a4a] xl:mt-[3px] xl:text-[14px] xl:leading-[19px]">{c.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

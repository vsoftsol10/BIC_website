import useReveal from '../../hooks/useReveal';
import useMarquee from '../../hooks/useMarquee';
import { CLIENTS, CLIENT_ROWS, CLIENTS_SECTION } from '../../data/clients';
import { cn } from '../../utils/cn';

// One group = one full set of the row's logos. Every card is a real <img> with the client's name in
// its alt text inside a <ul>, so search engines and screen readers read the client list as text.
// The second group only exists to make the loop seamless: it is hidden from both (aria-hidden, empty alt).
// (`cl-row`, `cl-track` and `cl-g` are hooks that useMarquee.js looks up; the look is all Tailwind.)
function Group({ clients, real, hidden }) {
  return (
    <ul
      className={cn('cl-g m-0 flex flex-none list-none p-0', hidden && 'hidden')}
      aria-hidden={real ? undefined : 'true'}
    >
      {clients.map((i) => {
        const c = CLIENTS[i];
        return (
          <li
            key={c.name}
            className="mr-3 box-border h-full w-[148px] flex-none rounded-lg border-2 border-[#ff5f02] bg-white px-3 py-2 md:mr-4 md:w-[230px] md:rounded-[10px] md:border-[3px] md:px-[18px] md:py-3 xl:mr-5 xl:w-[280px] xl:border-[3.5px] xl:px-5 xl:py-3.5"
            style={c.bg ? { backgroundColor: c.bg } : undefined}
          >
            <img
              className="pointer-events-none block size-full object-contain object-center select-none"
              src={c.logo}
              alt={real ? `${c.name} logo` : ''}
              width={c.width}
              height={c.height}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </li>
        );
      })}
    </ul>
  );
}

// "Our Client": heading (rises) -> subtitle (rises) -> two logo rows (fade in once, then loop forever;
// each row stops when hovered).
export default function OurClients() {
  const { ref: titleRef, className: titleClass } = useReveal('', { early: true });
  const { ref: subRef, className: subClass } = useReveal();
  const { ref: marqueeRef, inView, reduced } = useMarquee(CLIENT_ROWS);

  return (
    <section className="w-full overflow-hidden pb-10 font-sans md:pb-14" id="clients" aria-labelledby="cls-title">
      <div className={titleClass} ref={titleRef}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <h2 id="cls-title" className="px-5 pt-11 text-center font-sora text-[clamp(30px,8vw,40px)] leading-[1.2] font-bold text-[#7db343] md:pt-14 md:text-[44px] xl:pt-7 xl:text-[52px] xl:leading-[64px]">
            {CLIENTS_SECTION.title}
          </h2>
        </div>
      </div>

      <div className={subClass} ref={subRef}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <p className="px-6 pt-3 text-center text-[17px] leading-snug font-semibold text-navy md:text-2xl xl:pt-[30px] xl:text-[28px] xl:leading-[34px]">
            {CLIENTS_SECTION.subtitle}
          </p>
        </div>
      </div>

      <div
        ref={marqueeRef}
        className={cn(
          'mt-6 flex flex-col gap-3 overflow-hidden transition-opacity duration-[900ms] md:mt-8 md:gap-4 xl:mt-10 xl:gap-8',
          inView ? 'opacity-100' : 'opacity-0',
        )}
        role="region"
        aria-label={CLIENTS_SECTION.regionLabel}
      >
        {CLIENT_ROWS.map((row) => (
          <div
            className={cn('cl-row relative h-[72px] flex-none overflow-hidden md:h-[104px] xl:h-32', reduced && 'overflow-x-auto [scrollbar-width:none]')}
            key={row.clients[0]}
          >
            <div className={cn('cl-track flex h-full will-change-transform backface-hidden', reduced ? 'w-full justify-center transform-none!' : 'w-max')}>
              <Group clients={row.clients} real />
              <Group clients={row.clients} real={false} hidden={reduced} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

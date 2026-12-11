import useReveal from '../../hooks/useReveal';
import { CAREER_LEARN } from '../../data/careers';
import CareerIcon from './CareerIcons';

// "Learn on Live Projects": a green heading and three cards.
// Animation (same as the prototype): the heading rises and fades in, then the three cards rise together,
// one step after the other (0 / .11 / .22 s).
// Phones: one column. Tablets: two columns (the last card sits centred). Desktop (lg+): three in a row.
export default function CareerLearn() {
  const { ref: titleRef, className: titleClass } = useReveal('', { early: true });
  const { ref: cardsRef, className: cardsClass } = useReveal();

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="career-learn-title">
      <div ref={titleRef} className={titleClass}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-10 md:px-8 md:pt-12 xl:px-[72px] xl:pt-[56px]">
          <h2
            id="career-learn-title"
            className="font-sora text-[26px] leading-tight font-bold text-brand md:text-[32px] xl:text-[40px]"
          >
            {CAREER_LEARN.title}
          </h2>
        </div>
      </div>

      <div ref={cardsRef} className={cardsClass}>
        <ul className="mx-auto mt-6 grid max-w-[1440px] list-none grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3 xl:mt-[34px] xl:gap-[20px] xl:px-[70px]">
          {CAREER_LEARN.items.map((item, i) => (
            <li
              key={item.title}
              className="rv-tile rv-up flex flex-col items-center rounded-lg border border-[#a2a2a2] bg-white px-4 pt-6 pb-7 text-center last:sm:col-span-2 last:sm:mx-auto last:sm:w-[calc(50%-0.5rem)] last:lg:col-span-1 last:lg:mx-0 last:lg:w-auto xl:min-h-[250px] xl:px-[18px] xl:pt-[22px]"
              style={{ '--d': `${(i * 0.11).toFixed(2)}s` }}
            >
              <span className="flex size-[72px] shrink-0 items-center justify-center rounded-full border-2 border-[#2692e0] xl:size-20">
                <CareerIcon name={item.icon} />
              </span>
              <h3 className="mt-4 font-sora text-lg leading-snug font-bold text-[#0d2e3e] xl:mt-[18px] xl:text-[22px]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[440px] text-base leading-normal font-medium text-[#474747] xl:mt-3 xl:max-w-none xl:text-[20px] xl:leading-6">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import useReveal from '../../hooks/useReveal';
import { WHY_BARANI } from '../../data/whyBarani';
import WhyIcon from './WhyIcons';

// "Why Barani": three parts that each fade up on their own:
//   1. the small green label   2. the heading   3. the row of four cards
// (the label and heading are short, so they start as soon as they touch the screen)
export default function WhyBarani() {
  const { ref: labelRef, className: labelClass } = useReveal('', { early: true });
  const { ref: titleRef, className: titleClass } = useReveal('', { early: true });
  const { ref: cardsRef, className: cardsClass } = useReveal();

  return (
    <section className="w-full overflow-hidden pb-10 font-sans md:pb-14 xl:pb-0" aria-labelledby="why-title">
      <div className={labelClass} ref={labelRef}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <p className="px-5 pt-10 text-center text-lg leading-snug font-semibold text-brand-dark xl:pt-6 xl:text-[23px]">
            {WHY_BARANI.eyebrow}
          </p>
        </div>
      </div>

      <div className={titleClass} ref={titleRef}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <h2 id="why-title" className="px-6 pt-2 text-center text-2xl leading-[1.3] font-medium text-navy md:text-[28px] xl:text-[32px]">
            {WHY_BARANI.title}
          </h2>
        </div>
      </div>

      <div className={cardsClass} ref={cardsRef}>
        <ul className="rv-tile rv-up mx-auto mt-6 grid max-w-[1440px] list-none grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-6 xl:mt-7 xl:grid-cols-4 xl:gap-2.5 xl:px-2.5">
          {WHY_BARANI.items.map((item) => (
            <li key={item.title} className="rounded-xl border border-[#a3a3a3] bg-white px-5 pt-6 pb-7 text-center xl:rounded-[10px] xl:pt-3 xl:pb-6">
              <span className="relative mx-auto block size-[90px] rounded-full border-2 border-[#2090e0] [&>svg]:absolute [&>svg]:-top-0.5 [&>svg]:-left-[1.8px] [&>svg]:block [&>svg]:size-[90px]">
                <WhyIcon name={item.icon} />
              </span>
              <h3 className="mt-4 font-sora text-[19px] leading-snug font-semibold text-[#123347] xl:text-[18px]">{item.title}</h3>
              <p className="mx-auto mt-2.5 max-w-[440px] text-base leading-relaxed font-medium text-[#4c4c4c] xl:max-w-[322px]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

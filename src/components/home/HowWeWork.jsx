import useReveal from '../../hooks/useReveal';
import { HOW_WE_WORK } from '../../data/howWeWork';
import step1 from '../../assets/images/how-we-work/step-1.jpg';
import step2 from '../../assets/images/how-we-work/step-2.jpg';
import step3 from '../../assets/images/how-we-work/step-3.jpg';
import step4 from '../../assets/images/how-we-work/step-4.jpg';

const PHOTOS = [step1, step2, step3, step4];

// arrow between two steps: points right on tablet/desktop, down on phones
const Arrow = () => (
  <svg
    className="pointer-events-none absolute top-[105px] left-[34px] w-7 rotate-90 md:top-[58px] md:right-[-26px] md:left-auto md:w-8 md:rotate-0 xl:top-[65px] xl:right-[-66px] xl:w-[52px]"
    viewBox="0 0 62 19"
    fill="none"
    stroke="#0f1419"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M1.5 9.5H60M52.5 1.5 60 9.5l-7.5 8" />
  </svg>
);

// "How We Work": label (rises) -> heading (rises) -> four steps (rise one after another, 0.11s apart).
// Markup is an ordered list of the four steps (photo + h3 + description) so search engines and screen readers
// read it as a process. Phones: vertical list. Tablet + desktop: four columns with arrows between.
export default function HowWeWork() {
  const { ref: labelRef, className: labelClass } = useReveal('', { early: true });
  const { ref: titleRef, className: titleClass } = useReveal('', { early: true });
  const { ref: listRef, className: listClass } = useReveal();

  return (
    <section className="w-full overflow-hidden pb-11 font-sans [--hww-ink:#062a3a] md:pb-14" aria-labelledby="hww-title">
      <div className={labelClass} ref={labelRef}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <p className="px-5 pt-10 text-center text-lg leading-snug font-semibold text-brand-dark md:pt-12 xl:pt-7 xl:text-[23px]">
            {HOW_WE_WORK.eyebrow}
          </p>
        </div>
      </div>

      <div className={titleClass} ref={titleRef}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <h2 id="hww-title" className="px-6 pt-2 text-center text-2xl leading-[1.3] font-medium text-(--hww-ink) md:text-[28px] xl:text-[32px]">
            {HOW_WE_WORK.title}
          </h2>
        </div>
      </div>

      <div className={`${listClass} mt-7 px-5 md:mt-9 md:px-6 xl:mt-8`} ref={listRef}>
        <ol className="mx-auto grid max-w-[480px] list-none grid-cols-1 p-0 md:max-w-[1000px] md:grid-cols-4 md:gap-5 xl:max-w-[1240px] xl:gap-x-20">
          {HOW_WE_WORK.steps.map((step, i) => (
            <li
              key={step.title}
              className="rv-tile rv-up relative flex items-start gap-[18px] pb-[30px] text-left last:pb-0 md:block md:pb-0 md:text-center"
              style={{ '--d': `${i * 0.11}s` }}
            >
              <span className="relative block size-24 flex-none rounded-full bg-white p-1 shadow-[3px_4px_8px_rgba(0,0,0,0.12)] md:mx-auto md:size-32 xl:size-[146px]">
                <img
                  className="block size-full rounded-full object-cover"
                  src={PHOTOS[i]}
                  alt={step.alt}
                  width="138"
                  height="138"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className="absolute top-0.5 left-1 grid size-6 place-items-center rounded-full bg-[#7fb147] text-xs leading-none font-medium text-[#00160a] md:top-1.5 md:left-2 md:size-[26px] md:text-[13px] xl:top-[11px] xl:left-3.5 xl:size-6"
                  aria-hidden="true"
                >
                  {`0${i + 1}`}
                </span>
              </span>

              <div className="min-w-0 flex-1 pt-1 md:pt-0">
                <h3 className="font-sora text-lg leading-snug font-semibold text-(--hww-ink) md:mt-4 xl:mt-5 xl:text-[22px]">
                  <span className="sr-only">{`Step ${i + 1}: `}</span>
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-normal font-medium text-[#3b3b3b] xl:text-[18px] xl:leading-snug">
                  {step.lines.join(' ')}
                </p>
              </div>

              {i < HOW_WE_WORK.steps.length - 1 && <Arrow />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

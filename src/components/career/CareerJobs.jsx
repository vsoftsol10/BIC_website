import useReveal from '../../hooks/useReveal';
import { CAREER_JOBS } from '../../data/careers';
import { ArrowIcon, BriefcaseIcon, ClockIcon, PinIcon } from './CareerIcons';

// "Current Openings": a green heading and one card per job from data/careers.js.
// Each card is an <article> with its own <h3>, so every role reads as a separate item for search engines
// (the same list also becomes JobPosting structured data, see data/seo.js).
// Animation (same as the prototype): the heading rises in, the cards fade in one step after the other (0 / .11 / .22 s).
// "Apply now" tells the page which job was picked (onApply) so the form below can fill in the role and location.
// Phones: one column. Tablets: two columns (last card centred). Desktop (lg+): three in a row.
export default function CareerJobs({ onApply }) {
  const { ref: titleRef, className: titleClass } = useReveal('', { early: true });
  const { ref: cardsRef, className: cardsClass } = useReveal();

  return (
    <section id="openings" className="w-full scroll-mt-24 overflow-hidden font-sans" aria-labelledby="career-jobs-title">
      <div ref={titleRef} className={titleClass}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-12 md:px-8 md:pt-14 xl:px-[72px] xl:pt-[84px]">
          <h2
            id="career-jobs-title"
            className="font-sora text-[26px] leading-tight font-bold text-brand md:text-[32px] xl:text-[40px]"
          >
            {CAREER_JOBS.title}
          </h2>
        </div>
      </div>

      <div ref={cardsRef} className={cardsClass}>
        {CAREER_JOBS.items.length === 0 ? (
          <p className="rv-tile rv-fade mx-auto mt-6 max-w-[1440px] px-5 text-lg text-[#474747] md:px-8 xl:px-[72px]">
            {CAREER_JOBS.empty}
          </p>
        ) : (
          <ul className="mx-auto mt-6 grid max-w-[1440px] list-none grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3 xl:mt-[34px] xl:gap-[28px] xl:px-[64px]">
            {CAREER_JOBS.items.map((job, i) => (
              <li
                key={job.id}
                className="rv-tile rv-fade flex last:sm:col-span-2 last:sm:mx-auto last:sm:w-[calc(50%-0.5rem)] last:lg:col-span-1 last:lg:mx-0 last:lg:w-auto"
                style={{ '--d': `${(i * 0.11).toFixed(2)}s` }}
              >
                <article className="flex w-full flex-col rounded-lg border border-[#a2a2a2] bg-white p-[11px] xl:p-[11px] xl:pb-[18px]">
                  <p className="w-fit rounded-full border border-[#2797e9] bg-[#c6e2f6] px-3 py-1 text-sm leading-snug font-medium text-[#2797e9] xl:px-[11px] xl:py-[5px] xl:text-[17px]">
                    {job.category}
                  </p>
                  <h3 className="mt-5 font-sora text-[22px] leading-tight font-bold text-[#082f43] xl:mt-[26px] xl:text-[26px]">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-lg text-[#2a2a2a] xl:text-[22px]">Barani Group</p>

                  <ul className="mt-4 flex list-none flex-col gap-3 text-base text-[#8f8f8f] xl:mt-5 xl:gap-[18px] xl:text-[19px]">
                    <li className="flex items-center gap-2">
                      <PinIcon className="size-4 flex-none" />
                      <span>{job.location}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ClockIcon className="size-4 flex-none" />
                      <span>{job.type}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <BriefcaseIcon className="size-4 flex-none" />
                      <span>{job.experience}</span>
                    </li>
                  </ul>

                  <div className="mt-auto pt-5 xl:pt-6">
                    <button
                      type="button"
                      onClick={() => onApply(job)}
                      aria-label={`${CAREER_JOBS.apply}: ${job.title}, ${job.location}`}
                      className="inline-flex h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#0c98ff] font-sora text-lg font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:brightness-[0.92] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#0c98ff] active:scale-[0.97] motion-reduce:transition-none xl:h-[58px] xl:text-[24px]"
                    >
                      {CAREER_JOBS.apply}
                      <ArrowIcon className="size-5 xl:size-6" />
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

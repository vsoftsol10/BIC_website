import { Link } from 'react-router-dom';
import useReveal from '../../hooks/useReveal';
import { SOLUTION_PATHS } from '../../data/solution';

// "Tell Us What You Need To Solve": a heading band and a row of four goal cards.
// Each band rises and fades in on its own when it scrolls into view (all four cards together), like the prototype.
export default function SolutionPaths() {
  const { ref: headRef, className: headClass } = useReveal();
  const { ref: rowRef, className: rowClass } = useReveal();

  return (
    <>
      <section ref={headRef} className={`${headClass} w-full overflow-hidden font-sans`} aria-labelledby="sol-paths-title">
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-10 text-center md:px-8 md:pt-12 xl:pt-[54px]" style={{ '--d': '0s' }}>
          <h2 id="sol-paths-title" className="font-sora text-[22px] leading-tight font-bold text-[#7db343] md:text-[26px] xl:text-[29px]">
            {SOLUTION_PATHS.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[820px] text-base leading-snug font-bold text-[#4b4b4b] md:mt-4 md:text-lg xl:mt-[26px] xl:max-w-none xl:text-[20px]">
            {SOLUTION_PATHS.subtitle}
          </p>
        </div>
      </section>

      <section ref={rowRef} className={`${rowClass} w-full overflow-hidden font-sans`} aria-label="Find your solution by goal">
        <ul
          className="rv-tile rv-up mx-auto grid max-w-[1440px] grid-cols-1 gap-3 px-5 pt-7 pb-8 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:gap-2.5 xl:px-[18px] xl:pt-[40px] xl:pb-[38px]"
          style={{ '--d': '0s' }}
        >
          {SOLUTION_PATHS.cards.map((card) => (
            <li key={card.to} className="flex">
              <Link
                to={card.to}
                className="flex w-full flex-col items-center justify-center rounded-2xl border border-[#a7a6a7] px-6 py-8 text-center transition-[background,transform] duration-150 hover:bg-black/[0.035] focus-visible:bg-black/[0.035] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a74c9] active:scale-[0.985] motion-reduce:transition-none xl:min-h-[149px] xl:px-5 xl:py-[34px]"
              >
                <h3 className="font-[family-name:Lato,Inter,sans-serif] text-lg leading-tight font-bold text-black">{card.title}</h3>
                <p className="mt-5 text-[15px] leading-[19px] font-semibold text-[#4b4b4b] xl:mt-[22px]">{card.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

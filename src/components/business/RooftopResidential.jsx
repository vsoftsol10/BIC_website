import { useRef } from 'react';
import useReveal from '../../hooks/useReveal';
import useParallax from '../../hooks/useParallax';

// "Residential Rooftop Solar": green label, one-line heading, then a photo on the left and a bullet list on the right.
// Animation (same as the other B Square pages): the headings rise in, the photo is revealed from its left edge with a
// slight zoom-out and a small scroll parallax, the list rises .11s later.
// Phones and tablets: photo first, then the list. Desktop (lg+): side by side.
export default function RooftopResidential({ section, image }) {
  const { ref: headRef, className: headClass } = useReveal('', { early: true });
  const { ref, className } = useReveal();
  const photoTile = useRef(null);
  useParallax(photoTile);

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="rooftop-residential-title">
      <div ref={headRef} className={headClass}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-12 text-center md:px-8 md:pt-14 xl:px-8 xl:pt-[52px]">
          <h2 id="rooftop-residential-title" className="font-sora text-[20px] leading-tight font-bold text-[#7cb342] md:text-[22px]">
            {section.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] font-sora text-[20px] leading-snug text-[#09354f] md:text-[24px] xl:mt-[22px] xl:max-w-none xl:text-[27px] xl:leading-[36px]">
            {section.text}
          </p>
        </div>
      </div>

      <div
        ref={ref}
        className={`${className} mx-auto mt-7 grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 pb-12 md:px-8 md:pb-14 lg:grid-cols-2 lg:gap-8 xl:mt-[40px] xl:grid-cols-[650px_1fr] xl:gap-[60px] xl:px-[43px] xl:pb-[66px]`}
      >
        <div ref={photoTile} className="rv-tile rv-clip-l" style={{ '--d': '0s' }}>
          <img
            className="block aspect-[650/380] w-full rounded-[20px] object-cover"
            src={image}
            alt={section.alt}
            width="1296"
            height="756"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="rv-tile rv-up" style={{ '--d': '0.11s' }}>
          <ul className="list-disc space-y-1 pl-6 text-base leading-[1.5] text-black md:text-lg xl:space-y-0 xl:pl-8 xl:text-[20px] xl:leading-[39px]">
            {section.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import useReveal from '../../hooks/useReveal';
import useParallax from '../../hooks/useParallax';
import photo from '../../assets/images/who-we-are.jpg';

export default function WhoWeAre() {
  const { ref, className } = useReveal('who');
  const photoTile = useRef(null);
  useParallax(photoTile);

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="who-title">
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-7 px-5 pt-10 pb-4 md:grid-cols-[1.15fr_1fr] md:gap-8 md:px-8 md:pt-12 md:pb-6 xl:grid-cols-[790fr_650fr] xl:gap-4 xl:px-[22px] xl:pt-[30px] xl:pb-0`}
      >
        {/* left: text rises up and fades in */}
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <p className="text-lg leading-snug font-semibold text-brand-dark xl:text-[23px]">Who Are We</p>
          <h2 id="who-title" className="mt-3 text-2xl leading-[1.3] font-medium text-navy md:text-[28px] xl:mt-5 xl:text-[32px] xl:leading-tight">
            Building the Infrastructure Behind a Better Energy Future.
          </h2>
          <p className="mt-3.5 max-w-[745px] text-base leading-relaxed font-medium text-[#3d3d3d] md:text-[17px] xl:text-[20px] xl:leading-[1.3]">
            Barani Group of Companies brings together capabilities across land and project
            development, renewable energy, electrical infrastructure, civil works and
            operational services.
          </p>
        </div>

        {/* right: photo is revealed from the right edge, with a slight zoom-out + scroll parallax */}
        <div ref={photoTile} className="rv-tile rv-clip-r" style={{ '--d': '0.11s' }}>
          <img
            className="block aspect-[16/10] w-full rounded-xl object-cover md:aspect-[620/295] xl:max-w-[620px]"
            src={photo}
            alt="Power transformer and transmission tower at a Barani substation"
            width="620"
            height="295"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import useReveal from '../../hooks/useReveal';
import photo from '../../assets/images/cta-solar.webp';

// Phones + tablets: text on top, photo underneath. Desktop (lg+): text sits on the right of the photo.
// Animation (same as the prototype): the whole band, photo + text together, fades in once (opacity only,
// 1s, no delay) when it scrolls into view.
// The Solution page uses the same band but reveals it top-to-bottom: <HomeCta reveal="clip-b" />.
export default function HomeCta({ reveal = 'fade' }) {
  const { ref, className } = useReveal();

  return (
    <section ref={ref} className={`${className} w-full overflow-hidden pb-2.5 font-sans`} aria-labelledby="hc-title">
      <div className={`rv-tile ${reveal === 'clip-b' ? 'rv-clip-b' : 'rv-fade'} mx-auto flex max-w-[1440px] flex-col lg:grid`} style={{ '--d': '0s' }}>
        <img
          className="order-1 h-[220px] w-full object-cover object-left md:h-[300px] lg:order-none lg:col-start-1 lg:row-start-1 lg:mt-7 lg:h-auto lg:aspect-[2880/784]"
          src={photo}
          width="2880"
          height="784"
          loading="lazy"
          decoding="async"
          alt="Rows of solar panels in a solar farm at sunset"
        />
        <div className="relative z-10 mx-auto w-full max-w-[720px] px-5 pt-9 pb-7 text-left md:px-8 md:pt-12 md:pb-9 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:max-w-[520px] lg:self-start lg:justify-self-end lg:px-0 lg:pt-5 lg:pr-[30px] lg:pb-0 lg:text-right xl:max-w-[600px]">
          <h2 id="hc-title" className="text-[26px] leading-tight font-bold text-balance text-navy md:text-[32px] lg:text-[28px] xl:text-[36px] xl:leading-[44px]">
            Let’s Build a sustainable Future Together
          </h2>
          <p className="mt-3 mb-5 text-[15px] leading-normal text-[#777] md:mt-3.5 md:mb-6 md:text-base lg:text-sm xl:mt-3.5 xl:mb-5 xl:text-base">
            Have a renewable energy or infrastructure project in mind? Connect with Barani Group to explore how our capabilities can support your project.
          </p>
          <Link
            className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#7db343] text-lg font-semibold text-white no-underline transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:brightness-[0.92] active:scale-[0.985] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-navy sm:w-auto sm:min-w-[240px] sm:px-8 md:h-[54px] md:text-xl lg:h-11 lg:min-w-[200px] lg:text-lg xl:h-[53px] xl:w-[278px] xl:text-[26px]"
            to="/contact"
          >
            Contact US <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

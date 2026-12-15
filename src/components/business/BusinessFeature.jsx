import { useRef } from 'react';
import useReveal from '../../hooks/useReveal';
import useParallax from '../../hooks/useParallax';

// One "photo + bullet list" row of a business page (planning, procurement, civil, ...).
// `side` decides which side the photo sits on at desktop (lg and up); on phones and tablets the photo
// always comes first and the list follows underneath.
// Animation (same as the prototype and the Solution rows): the photo is revealed from its outer edge with a
// slight zoom-out and a small scroll parallax, the list rises and fades in .11s later (or first, when it is on the left).
export default function BusinessFeature({ feature, image, soft = false }) {
  const { ref, className } = useReveal();
  const photoTile = useRef(null);
  useParallax(photoTile);
  const photoLeft = feature.side === 'left';

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby={`bf-${feature.id}-title`}>
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 py-4 md:px-8 md:py-5 lg:grid-cols-2 lg:gap-8 xl:gap-[20px] xl:px-[32px] xl:py-[21px] ${
          photoLeft ? 'xl:grid-cols-[653px_1fr]' : 'xl:grid-cols-[1fr_653px]'
        }`}
      >
        <div
          ref={photoTile}
          className={`rv-tile ${photoLeft ? 'rv-clip-l' : 'rv-clip-r'} order-1 lg:order-none`}
          style={{ '--d': photoLeft ? '0s' : '0.11s' }}
        >
          <img
            className="block aspect-[653/381] w-full rounded-[20px] object-cover"
            src={image}
            alt={feature.alt}
            width="649"
            height="377"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div
          className={`rv-tile rv-up order-2 lg:order-none ${photoLeft ? '' : 'lg:row-start-1 lg:col-start-1'} xl:px-3`}
          style={{ '--d': photoLeft ? '0.11s' : '0s' }}
        >
          <h2 id={`bf-${feature.id}-title`} className="font-sora text-[24px] leading-[1.25] font-semibold text-[#093044] md:text-[28px] xl:text-[34px] xl:leading-[42px]">
            {feature.title}
          </h2>
          <ul className={`mt-4 list-disc space-y-1 pl-6 text-base leading-[1.5] ${soft ? 'font-medium text-[#484848]' : 'text-black'} md:text-lg xl:mt-5 xl:space-y-0 xl:pl-8 xl:text-[22px] xl:leading-[40px]`}>
            {feature.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

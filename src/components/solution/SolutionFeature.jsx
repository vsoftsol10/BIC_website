import { useRef } from 'react';
import useReveal from '../../hooks/useReveal';
import useParallax from '../../hooks/useParallax';

// One "photo + text" row. `imageSide` decides which side the photo sits on at desktop (lg and up);
// on phones and tablets the photo always comes first and the text follows underneath.
// Animation (same as the prototype): the photo is revealed from its outer edge with a slight zoom-out and a
// small scroll parallax, the text rises and fades in .11s later (or first, when the text is on the left).
export default function SolutionFeature({ id, imageSide, label, title, bullets, image, alt }) {
  const { ref, className } = useReveal();
  const photoTile = useRef(null);
  useParallax(photoTile);
  const photoLeft = imageSide === 'left';

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby={`sol-${id}-title`}>
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 py-5 md:px-8 lg:grid-cols-2 lg:gap-6 lg:px-8 xl:px-[34px] ${
          photoLeft ? 'xl:grid-cols-[655px_1fr]' : 'xl:grid-cols-[1fr_655px]'
        }`}
      >
        <div
          ref={photoTile}
          className={`rv-tile ${photoLeft ? 'rv-clip-l' : 'rv-clip-r'} order-1 lg:order-none`}
          style={{ '--d': photoLeft ? '0s' : '0.11s' }}
        >
          <img
            className="block aspect-[655/305] w-full rounded-[20px] object-cover"
            src={image}
            alt={alt}
            width="655"
            height="305"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div
          className={`rv-tile rv-up order-2 lg:order-none ${photoLeft ? '' : 'lg:row-start-1 lg:col-start-1'}`}
          style={{ '--d': photoLeft ? '0.11s' : '0s' }}
        >
          <p className="font-sora text-lg leading-snug font-semibold text-[#7db343] xl:text-[20px]">{label}</p>
          <h2
            id={`sol-${id}-title`}
            className="mt-3 max-w-[520px] font-sora text-[22px] leading-[1.25] font-semibold text-[#0b354d] md:text-2xl xl:mt-[18px] xl:text-[28px] xl:leading-[34px]"
          >
            {title}
          </h2>
          <ul className="mt-4 list-disc pl-6 text-base leading-[1.45] font-medium text-[#4b4b4b] marker:text-[#4b4b4b] md:text-[17px] xl:mt-[26px] xl:pl-7 xl:text-[19px] xl:leading-[26px]">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

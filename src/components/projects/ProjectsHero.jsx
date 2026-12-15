import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

// Full-width banner for the project pages. With `video` it is built like the Home hero (autoplay, muted, looping,
// a lighter file for phones, a still poster while loading and for "reduce motion"). Without `video` it shows
// the still `image` instead (Wind Projects page).
// Animation (same timing as the Home hero and the prototype): the picture fades in and settles from a slight zoom,
// then the title, text and buttons rise one by one.
// Props: title, text, gridId (id of the section the first button scrolls to), exploreLabel, contactLabel, and either
//   video, mobileVideo, poster (files in /public/videos)   or   image, imageAlt (an imported picture).
export default function ProjectsHero({ title, text, video, mobileVideo, poster, image, imageAlt = '', gridId, exploreLabel, contactLabel }) {
  const still = poster || image;
  const videoRef = useRef(null);
  const [animate] = useState(() => !prefersReducedMotion());
  const [shown, setShown] = useState(!animate);

  useEffect(() => {
    const el = videoRef.current;
    if (!animate) {
      if (el) el.pause(); // reduced motion: just the still poster image
      return undefined;
    }
    // Start the entrance once fonts + poster are ready (max 1.5s wait), so text never jumps mid-animation.
    let alive = true;
    const img = new Image();
    img.src = still;
    const ready = Promise.all([document.fonts ? document.fonts.ready : null, img.decode ? img.decode().catch(() => {}) : null]);
    const timeout = new Promise((resolve) => {
      setTimeout(resolve, 1500);
    });
    Promise.race([ready, timeout]).then(() => {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (alive) setShown(true);
        }),
      );
    });
    return () => {
      alive = false;
    };
  }, [animate, still]);

  const src = video && window.matchMedia('(max-width: 700px)').matches ? mobileVideo : video;

  const rise = (delay) => ({
    className: cn(
      'will-change-[transform,opacity]',
      animate && `transition-[opacity,transform] duration-[850ms] ${EASE} motion-reduce:transition-none`,
      animate && !shown && 'translate-y-4 opacity-0',
    ),
    style: animate ? { transitionDelay: `${delay}s` } : undefined,
  });

  const goToGrid = (event) => {
    const target = document.getElementById(gridId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      className={cn(
        'relative isolate flex w-full items-center overflow-hidden font-sans text-white',
        video ? 'min-h-[520px] md:min-h-[580px] xl:min-h-[653px]' : 'min-h-[440px] md:min-h-[470px] xl:min-h-[479px]',
        animate ? 'bg-white' : 'bg-[#27506b]',
      )}
      aria-labelledby="projects-hero-title"
    >
      <div
        className={cn(
          '-z-10 absolute inset-0',
          animate && `transition-[opacity,transform] [transition-duration:1200ms,1800ms] ${EASE} motion-reduce:transition-none`,
          animate && !shown && 'scale-[1.04] opacity-0',
        )}
        aria-hidden={video ? 'true' : undefined}
      >
        {video ? (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        ) : (
          <img
            className="absolute inset-0 size-full object-cover object-[72%_center] md:object-[65%_center] xl:object-center"
            src={image}
            width="2000"
            height="665"
            fetchPriority="high"
            decoding="async"
            alt={imageAlt}
          />
        )}
        {/* soft shade so the white text stays readable on every screen size */}
        <div className="absolute inset-0 bg-[rgba(6,35,58,0.5)] md:bg-[linear-gradient(90deg,rgba(6,35,58,0.62),rgba(6,35,58,0.3)_65%,rgba(6,35,58,0.12))]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 md:py-[72px] xl:px-[10px]">
        <h1
          id="projects-hero-title"
          className="max-w-[900px] font-sora text-[clamp(28px,8vw,34px)] leading-[1.2] font-bold [text-shadow:0_2px_10px_rgba(0,0,0,0.4)] sm:text-4xl lg:text-[42px] xl:max-w-none xl:text-[45px] xl:leading-[57px]"
        >
          <span className={cn('block', rise(0.2).className)} style={rise(0.2).style}>
            {title}
          </span>
        </h1>

        <p className="mt-4 max-w-[640px] text-lg leading-snug font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] md:mt-5 md:text-xl xl:mt-[26px] xl:max-w-[640px] xl:text-[24px] xl:leading-[28px]">
          <span className={cn('block', rise(0.33).className)} style={rise(0.33).style}>
            {text}
          </span>
        </p>

        <div
          className={cn('mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 xl:mt-[50px]', rise(0.46).className)}
          style={rise(0.46).style}
        >
          <a
            href={`#${gridId}`}
            onClick={goToGrid}
            className="inline-flex h-[52px] items-center justify-center rounded-md border-2 border-[#0e97e8] px-7 font-sora text-lg font-semibold text-white transition-[background,transform] duration-200 hover:bg-white/15 focus-visible:bg-white/15 focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white active:scale-[0.97] motion-reduce:transition-none xl:h-[60px] xl:px-[22px] xl:text-[24px]"
          >
            {exploreLabel}
          </a>
          <Link
            to="/contact"
            className="inline-flex h-[52px] items-center justify-center rounded-lg bg-[#0e97e8] px-9 font-sora text-lg font-semibold text-white transition-[filter,transform] duration-200 hover:brightness-[0.92] focus-visible:brightness-[0.92] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white active:scale-[0.97] motion-reduce:transition-none xl:h-[60px] xl:min-w-[283px] xl:text-[24px]"
          >
            {contactLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

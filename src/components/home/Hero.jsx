import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

// Files live in /public/videos (served from the site root).
const VIDEO_DESKTOP = '/videos/hero.mp4';
const VIDEO_MOBILE = '/videos/hero-mobile.mp4'; // smaller file for phones
const POSTER = '/videos/hero-poster.jpg';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Hero() {
  const videoRef = useRef(null);
  // Entrance animation is skipped for people who asked their device to reduce motion.
  const [animate] = useState(() => !prefersReducedMotion());
  const [shown, setShown] = useState(!animate);

  useEffect(() => {
    const video = videoRef.current;
    if (!animate) {
      if (video) video.pause(); // reduced motion: just the still poster image
      return undefined;
    }

    // Start the entrance once fonts + poster are ready (max 1.5s wait), so text never jumps mid-animation.
    let alive = true;
    const poster = new Image();
    poster.src = POSTER;
    const ready = Promise.all([
      document.fonts ? document.fonts.ready : null,
      poster.decode ? poster.decode().catch(() => {}) : null,
    ]);
    const timeout = new Promise((resolve) => { setTimeout(resolve, 1500); });
    Promise.race([ready, timeout]).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(() => { if (alive) setShown(true); }));
    });
    return () => { alive = false; };
  }, [animate]);

  const src = window.matchMedia('(max-width: 700px)').matches ? VIDEO_MOBILE : VIDEO_DESKTOP;

  // Entrance animation (same timing as the prototype): picture fades + settles, then text and button rise one by one.
  const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';
  const rise = (delay) => ({
    className: cn(
      'will-change-[transform,opacity]',
      animate && `transition-[opacity,transform] duration-[850ms] ${EASE} motion-reduce:transition-none`,
      animate && !shown && 'translate-y-4 opacity-0',
    ),
    style: animate ? { transitionDelay: `${delay}s` } : undefined,
  });

  return (
    <section
      className={cn(
        'relative isolate flex min-h-[520px] w-full items-center overflow-hidden font-poppins text-white md:min-h-[580px] xl:min-h-[653px]',
        animate ? 'bg-white' : 'bg-[#27506b]',
      )}
      aria-labelledby="hero-title"
    >
      <div
        className={cn(
          '-z-10 absolute inset-0',
          animate && `transition-[opacity,transform] [transition-duration:1200ms,1800ms] ${EASE} motion-reduce:transition-none`,
          animate && !shown && 'scale-[1.04] opacity-0',
        )}
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          src={src}
          poster={POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-[rgba(14,64,96,0.66)]" />
      </div>

      <div className="relative w-full px-5 py-14 text-center sm:px-8 md:py-[72px]">
        <h1 id="hero-title" className="mx-auto max-w-[900px] text-[clamp(25px,7.4vw,32px)] leading-tight font-semibold sm:text-4xl lg:text-[40px] xl:max-w-none xl:text-[45px]">
          <span className={cn('block', rise(0.2).className)} style={rise(0.2).style}>
            Powering Progress. Building a Sustainable Future.
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-[720px] text-base leading-relaxed md:mt-5 md:text-lg xl:mt-7 xl:max-w-[1180px] xl:text-[24px] xl:leading-[1.3]">
          <span className={rise(0.33).className} style={rise(0.33).style}>
            From project development and renewable energy infrastructure to engineering,
            construction and operations, we{' '}
          </span>
          <span className={rise(0.46).className} style={rise(0.46).style}>
            deliver integrated solutions that support the evolving energy landscape.
          </span>
        </p>

        <div className={cn('mt-7 md:mt-8 xl:mt-11', rise(0.59).className)} style={rise(0.59).style}>
          <Link
            to="/business/land"
            className="inline-flex h-[52px] w-full max-w-[320px] items-center justify-center rounded-lg bg-brand px-9 text-[17px] font-semibold text-white transition-[background,transform] duration-200 hover:-translate-y-px hover:bg-green focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white motion-reduce:transition-none sm:w-auto sm:min-w-[230px] md:h-[60px] md:text-lg xl:h-[70px] xl:min-w-[327px] xl:text-[25px]"
          >
            Explore Business
          </Link>
        </div>
      </div>
    </section>
  );
}

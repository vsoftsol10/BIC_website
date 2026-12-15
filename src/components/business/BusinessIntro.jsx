import useReveal from '../../hooks/useReveal';

// "Our Service" heading and one line of text. Animation (same as the prototype): rises and fades in
// (short band, so it starts as soon as it touches the screen).
export default function BusinessIntro({ intro, soft = false }) {
  const { ref, className } = useReveal('', { early: true });
  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="business-intro-title">
      <div ref={ref} className={className}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-4 md:px-8 md:pt-6 xl:px-[32px] xl:pt-[6px]">
          <h2 id="business-intro-title" className="font-sora text-xl leading-tight font-semibold text-[#588624] xl:text-[23px]">
            {intro.title}
          </h2>
          <p className={`mt-2 text-base leading-snug ${soft ? 'text-[#484848]' : 'text-black'} md:text-lg xl:mt-2.5 xl:text-[19px]`}>{intro.text}</p>
        </div>
      </div>
    </section>
  );
}

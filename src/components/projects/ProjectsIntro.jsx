import useReveal from '../../hooks/useReveal';

// "Our Projects" heading and one-line intro, centred. Animation (same as the prototype): rises and fades in
// as soon as it shows (short band, so it starts when it touches the screen).
export default function ProjectsIntro({ title, text, id = 'projects-title' }) {
  const { ref, className } = useReveal('', { early: true });
  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby={id}>
      <div ref={ref} className={className}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 pt-10 text-center md:px-8 md:pt-14 xl:px-4 xl:pt-[58px]">
          <h2 id={id} className="font-sora text-[34px] leading-tight font-bold text-brand md:text-[42px] xl:text-[48px]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-[1100px] font-sora text-lg leading-snug font-semibold text-navy md:text-[22px] xl:mt-6 xl:max-w-none xl:text-[28px] xl:leading-[36px]">
            {text}
          </p>
        </div>
      </div>
    </section>
  );
}

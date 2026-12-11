import useReveal from '../../hooks/useReveal';

// "Our Service" block: green eyebrow + one-line intro, then for each service a rounded photo and a navy heading
// with a bulleted list. A block can have the photo on the left (default) or on the right (`photoRight`), its own
// photo-to-text gap (`gap`) and its own space above the heading (`textTop`), in UI pixels, exactly as the UI does.
// Tablet/desktop (md+): built from the UI's proportions (UI screenshot = 607px wide), FULL WIDTH like the UI.
// --u is "one UI pixel" (screen width / 607). The photo (276 x 162u), the gaps AND the text sizes are a number
// of --u, so the whole section scales together and always looks like the UI:
//   eyebrow 9.3u, intro 8u, heading 15.2u (20u line), list 10.4u. Each bullet is 17.5u apart; when a bullet wraps
//   onto two lines its lines are 13.3u apart, as in the UI.
// A \n inside a title or bullet is the UI's own line break (used on tablet/desktop; on phones the text just wraps).
// Phones: the photo, then the heading and list under it (Home page sizes), for every block.
// Font: Poppins. Animation: the photo wipes in from its own side, the text rises in after it.
function ServiceBlock({ block, image }) {
  const { ref, className } = useReveal();
  const right = block.photoRight;

  return (
    <div
      ref={ref}
      className={`${className} mt-8 grid grid-cols-1 items-start gap-6 md:mt-[calc(var(--u)*17)] md:gap-[calc(var(--u)*var(--g))] ${
        right ? 'md:grid-cols-[1fr_calc(var(--u)*276)]' : 'md:grid-cols-[calc(var(--u)*276)_1fr]'
      }`}
      style={{ '--g': block.gap ?? 22, '--tt': block.textTop ?? 7.3 }}
    >
      <img
        className={`rv-tile ${right ? 'rv-clip-r md:order-2' : 'rv-clip-l'} aspect-[1.7] w-full rounded-xl object-cover md:rounded-[calc(var(--u)*10)]`}
        src={image}
        loading="lazy"
        decoding="async"
        alt={block.alt}
      />

      <div className="rv-tile rv-up md:mt-[calc(var(--u)*var(--tt))]" style={{ '--d': '0.15s' }}>
        <h2 className="text-2xl leading-[1.2] font-semibold text-[#09354f] md:text-[length:calc(var(--u)*15.2)] md:leading-[calc(var(--u)*20)] md:whitespace-pre-line">
          {block.title}
        </h2>
        <ul className="mt-4 md:mt-[calc(var(--u)*7.8)]">
          {block.items.map((item) => (
            <li
              key={item}
              className="relative pl-5 text-base leading-[1.6] text-[#4a4a4a] before:absolute before:top-[0.7em] before:left-1 before:size-[5px] before:rounded-full before:bg-[#4a4a4a] md:mb-[calc(var(--u)*4.2)] md:pl-[calc(var(--u)*15)] md:text-[length:calc(var(--u)*10.4)] md:leading-[calc(var(--u)*13.3)] md:whitespace-pre-line md:before:top-[calc(var(--u)*6.65)] md:before:left-[calc(var(--u)*5)] md:before:size-[calc(var(--u)*3)] md:before:-translate-y-1/2 md:last:mb-0"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function BusinessService({ service, images }) {
  const { ref, className } = useReveal();

  return (
    <section
      className="w-full overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,2400px)/607)] sm:px-8 md:px-[calc(var(--u)*12)] md:pt-[calc(var(--u)*24)] md:pb-[calc(var(--u)*24)]"
      aria-labelledby="bz-service-title"
    >
      <div ref={ref} className={className}>
        <p
          id="bz-service-title"
          className="rv-tile rv-up text-lg font-bold text-[#54871d] md:text-[length:calc(var(--u)*9.3)] md:leading-[1.2]"
        >
          {service.eyebrow}
        </p>
        <p
          className="rv-tile rv-up mt-1 text-base leading-[1.3] text-black md:mt-[calc(var(--u)*3.7)] md:text-[length:calc(var(--u)*8)]"
          style={{ '--d': '0.11s' }}
        >
          {service.intro}
        </p>
      </div>

      {service.blocks.map((block, i) => (
        <ServiceBlock key={block.title} block={block} image={images[i]} />
      ))}
    </section>
  );
}
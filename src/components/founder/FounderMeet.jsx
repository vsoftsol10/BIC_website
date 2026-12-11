import useReveal from '../../hooks/useReveal';
import { FOUNDER_MEET } from '../../data/founder';
import subha from '../../assets/images/founder/dr-subha-subramanian.png'; // save each founder's photo with these names
import subramanian from '../../assets/images/founder/mr-subramanian.png'; // (or change the imports)

// "Meet Our Founder" section, built from the UI's proportions (UI screenshot = 670px wide).
// Tablet/desktop (md+): --u is "one UI pixel" (screen width / 670), and EVERY size below (text, photos, gaps)
// is a number of --u, so the section always looks exactly like the UI at any width.
//   title 21.2u green, photos 234 x 235u, name 22.5u navy + small qualification, role 14.8u orange,
//   paragraph 10.8u grey in the UI's fixed lines (10 lines each).
//   First founder: photo left, text right. Second founder: text left, photo right.
// Font: Poppins (same as the rest of the Founder page).
// Phones: simple stacked layout (photo, then the text, which wraps to fit the screen).
// Animation: the title rises in; each founder starts on its own when it scrolls into view
// (the photo wipes in from its own side, the text rises in after it).
const PHOTOS = { subha, subramanian };

function FounderProfile({ person, first }) {
  const { ref, className } = useReveal();
  const right = person.photoRight;

  return (
    <article
      ref={ref}
      className={`${className} flex flex-col gap-6 md:items-start md:gap-[calc(var(--u)*12)] ${
        right ? 'md:flex-row-reverse' : 'md:flex-row'
      } ${first ? 'mt-6 md:mt-[calc(var(--u)*11)]' : 'mt-10 md:mt-[calc(var(--u)*19)]'}`}
      aria-label={person.name.replace('\u00A0', '')}
    >
      <img
        className={`rv-tile ${right ? 'rv-clip-r' : 'rv-clip-l'} aspect-square w-full max-w-[420px] flex-none object-cover md:aspect-auto md:h-[calc(var(--u)*235)] md:w-[calc(var(--u)*234)] md:max-w-none`}
        src={PHOTOS[person.key]}
        loading="lazy"
        decoding="async"
        alt={person.alt}
      />

      <div className="rv-tile rv-up min-w-0 flex-1 md:pt-[calc(var(--u)*14.4)]" style={{ '--d': '0.15s' }}>
        <h3 className="text-[26px] leading-[1.2] font-bold text-[#09354f] md:text-[length:calc(var(--u)*22.5)]">
          {person.name}
          {/* small qualification sits just after the name, slightly below its baseline, like the UI */}
          <span className="relative ml-1 text-sm font-normal text-black md:top-[calc(var(--u)*5)] md:ml-[calc(var(--u)*2)] md:text-[length:calc(var(--u)*10)]">
            {person.qualification}
          </span>
        </h3>

        <p className="mt-3 text-xl leading-[1.2] font-semibold text-orange md:mt-[calc(var(--u)*13.9)] md:text-[length:calc(var(--u)*14.8)]">
          {person.role}
        </p>

        {/* the paragraph keeps the UI's fixed lines on tablet/desktop; on phones it simply wraps to fit the screen */}
        <p className="mt-4 text-base leading-[1.45] font-semibold text-[#4a4a4a] md:mt-[calc(var(--u)*10.9)] md:text-[length:calc(var(--u)*10.8)] md:leading-[calc(var(--u)*13.6)]">
          {person.lines.map((line) => (
            <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
          ))}
        </p>
      </div>
    </article>
  );
}

export default function FounderMeet() {
  const { ref, className } = useReveal();

  return (
    <section
      className="mx-auto w-full max-w-[1600px] overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,1600px)/670)] sm:px-8 md:py-0 md:pt-[calc(var(--u)*22)] md:pr-[calc(var(--u)*11)] md:pb-[calc(var(--u)*19)] md:pl-[calc(var(--u)*4)]"
      aria-labelledby="fd-meet-title"
    >
      <div ref={ref} className={className}>
        <h2
          id="fd-meet-title"
          className="rv-tile rv-up text-[26px] leading-[1.2] font-bold text-[#639c27] md:text-[length:calc(var(--u)*21.2)]"
        >
          {FOUNDER_MEET.title}
        </h2>
      </div>

      {FOUNDER_MEET.people.map((person, i) => (
        <FounderProfile key={person.key} person={person} first={i === 0} />
      ))}
    </section>
  );
}
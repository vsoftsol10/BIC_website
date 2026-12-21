// import { Link } from 'react-router-dom';
// import useReveal from '../../hooks/useReveal';
// import { LEGAL_UPDATED, LEGAL_UPDATED_ISO } from '../../data/legal';

// // Turns {{label|target}} inside a text into a link: "/path" = page link inside the site, anything else (mailto:, tel:) = normal link.
// const LINK = /\{\{([^|}]+)\|([^}]+)\}\}/g;
// const linkClass =
//   'font-medium text-[#1a6fb0] underline decoration-[#1a6fb0]/40 underline-offset-2 transition-colors hover:text-navy hover:decoration-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0]';

// function RichText({ text }) {
//   const parts = [];
//   let last = 0;
//   [...text.matchAll(LINK)].forEach((match) => {
//     if (match.index > last) parts.push(text.slice(last, match.index));
//     const [whole, label, target] = match;
//     parts.push(
//       target.startsWith('/') ? (
//         <Link key={match.index} to={target} className={linkClass}>{label}</Link>
//       ) : (
//         <a key={match.index} href={target} className={linkClass}>{label}</a>
//       ),
//     );
//     last = match.index + whole.length;
//   });
//   if (last < text.length) parts.push(text.slice(last));
//   return <>{parts}</>;
// }

// const tocLink =
//   'block rounded py-1 transition-colors hover:text-[#54881b] focus-visible:text-[#54881b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0]';

// function TocList({ sections, onPick }) {
//   return (
//     <ol className="flex flex-col gap-0.5 text-[15px] leading-snug text-[#4b4b4b]">
//       {sections.map((s, i) => (
//         <li key={s.id}>
//           <a href={`#${s.id}`} onClick={onPick} className={tocLink}>
//             {i + 1}. {s.title}
//           </a>
//         </li>
//       ))}
//     </ol>
//   );
// }

// // Shared page for Privacy Policy and Terms & Conditions. Content comes from data/legal.js.
// //  - one <h1>, one <h2> per numbered section (good heading outline for search engines and screen readers)
// //  - phone/tablet: "On this page" is a collapsible list so the text starts straight away; desktop: sticky side list
// //  - long emails, addresses and words wrap instead of pushing the page sideways
// //  - links to the sister page and to Contact at the end (internal links)
// // Animation (same as the other pages): the title band rises and fades in as soon as the page opens.
// export default function LegalPage({ doc, id, related }) {
//   const { ref, className } = useReveal('', { early: true });
//   const closeToc = (e) => {
//     const details = e.currentTarget.closest('details');
//     if (details) details.open = false;
//   };

//   return (
//     <article aria-labelledby={id} className="w-full overflow-x-clip font-sans [overflow-wrap:anywhere] sm:[overflow-wrap:break-word]">
//       <header ref={ref} className={`${className} w-full overflow-hidden bg-[#f3f8ec]`}>
//         <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 py-9 sm:px-6 md:px-8 md:py-14 xl:px-9 xl:py-[64px]">
//           <p className="text-[15px] leading-snug font-medium text-[#df661a] md:text-lg xl:text-[20px]">{doc.eyebrow}</p>
//           <h1 id={id} className="mt-3 font-sora text-[28px] leading-[1.2] font-bold text-[#0b354d] sm:text-[32px] md:text-[38px] xl:text-[46px] xl:leading-[56px]">
//             {doc.title}
//           </h1>
//           <p className="mt-4 max-w-[900px] text-base leading-[1.6] text-[#4b4b4b] md:text-xl md:leading-[1.55] xl:text-[22px] xl:leading-[34px]">{doc.intro}</p>
//           <p className="mt-5 text-sm font-medium text-[#54881b] md:text-base">
//             Last updated: <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time>
//           </p>
//         </div>
//       </header>

//       <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 py-8 sm:px-6 md:px-8 md:py-12 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-16 xl:px-9 xl:py-[70px]">
//         <nav aria-label={`${doc.title} contents`} className="lg:sticky lg:top-28 lg:self-start">
//           {/* phone and tablet: collapsible */}
//           <details className="group rounded-xl border border-[#dbe8c9] bg-[#f9fcf5] lg:hidden">
//             <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-sora text-base font-semibold text-[#0b354d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0] [&::-webkit-details-marker]:hidden">
//               On this page
//               <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-[#54881b] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="m5 7.5 5 5 5-5" />
//               </svg>
//             </summary>
//             <div className="max-h-[60vh] overflow-y-auto px-4 pb-4">
//               <TocList sections={doc.sections} onPick={closeToc} />
//             </div>
//           </details>

//           {/* desktop: always open, sticky */}
//           <div className="hidden lg:block">
//             <p className="font-sora text-base font-semibold text-[#0b354d]">On this page</p>
//             <div className="mt-3 border-l-2 border-[#dbe8c9] pl-4 lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto">
//               <TocList sections={doc.sections} />
//             </div>
//           </div>
//         </nav>

//         <div className="max-w-[860px]">
//           {doc.sections.map((s, i) => (
//             <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24 border-b border-[#e6e6e6] py-6 first:pt-0 last:border-b-0 md:scroll-mt-28 md:py-9">
//               <h2 id={`${s.id}-title`} className="font-sora text-xl leading-[1.3] font-semibold text-[#093044] sm:text-[22px] md:text-[26px]">
//                 <span className="mr-2 text-[#7bb441]">{i + 1}.</span>
//                 {s.title}
//               </h2>
//               {s.paras?.map((p) => (
//                 <p key={p} className="mt-3 text-[15px] leading-[1.7] text-[#3d3d3d] sm:text-base md:mt-3.5 md:text-[17px]">
//                   <RichText text={p} />
//                 </p>
//               ))}
//               {s.bullets && (
//                 <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[#3d3d3d] marker:text-[#7bb441] sm:pl-6 sm:text-base md:mt-3.5 md:text-[17px]">
//                   {s.bullets.map((b) => (
//                     <li key={b}>
//                       <RichText text={b} />
//                     </li>
//                   ))}
//                 </ul>
//               )}
//               {s.after?.map((p) => (
//                 <p key={p} className="mt-3 text-[15px] leading-[1.7] text-[#3d3d3d] sm:text-base md:mt-3.5 md:text-[17px]">
//                   <RichText text={p} />
//                 </p>
//               ))}
//             </section>
//           ))}

//           {related && (
//             <aside aria-label="Related pages" className="mt-8 rounded-2xl bg-[#f3f8ec] p-5 sm:p-6 md:mt-10 md:p-8">
//               <p className="font-sora text-lg font-semibold text-[#0b354d] md:text-xl">{related.heading}</p>
//               <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
//                 {related.links.map((l) => (
//                   <Link
//                     key={l.to}
//                     to={l.to}
//                     className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#54881b] px-5 py-2.5 text-center text-[15px] font-medium text-[#3f6a12] transition-colors hover:bg-[#54881b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0]"
//                   >
//                     {l.label}
//                   </Link>
//                 ))}
//               </div>
//             </aside>
//           )}
//         </div>
//       </div>
//     </article>
//   );
// }


import { Link } from 'react-router-dom';
import useReveal from '../../hooks/useReveal';
import { LEGAL_UPDATED, LEGAL_UPDATED_ISO } from '../../data/legal';

// Turns {{label|target}} inside a text into a link: "/path" = page link inside the site, anything else (mailto:, tel:) = normal link.
const LINK = /\{\{([^|}]+)\|([^}]+)\}\}/g;
const linkClass =
  'font-medium text-[#1a6fb0] underline decoration-[#1a6fb0]/40 underline-offset-2 transition-colors hover:text-navy hover:decoration-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0]';

function RichText({ text }) {
  const parts = [];
  let last = 0;
  [...text.matchAll(LINK)].forEach((match) => {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [whole, label, target] = match;
    parts.push(
      target.startsWith('/') ? (
        <Link key={match.index} to={target} className={linkClass}>{label}</Link>
      ) : (
        <a key={match.index} href={target} className={linkClass}>{label}</a>
      ),
    );
    last = match.index + whole.length;
  });
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const tocLink =
  'block rounded py-1 transition-colors hover:text-[#54881b] focus-visible:text-[#54881b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0]';

function TocList({ sections, onPick }) {
  return (
    <ol className="flex flex-col gap-0.5 text-[15px] leading-snug text-[#4b4b4b]">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} onClick={onPick} className={tocLink}>
            {i + 1}. {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

// Shared page for Privacy Policy and Terms & Conditions. Content comes from data/legal.js.
//  - one <h1>, one <h2> per numbered section (good heading outline for search engines and screen readers)
//  - phone/tablet: "On this page" is a collapsible list so the text starts straight away; desktop: sticky side list
//  - long emails, addresses and words wrap instead of pushing the page sideways
//  - links to the sister page and to Contact at the end (internal links)
// Animation (same as the other pages): the title band rises and fades in as soon as the page opens.
export default function LegalPage({ doc, id, related }) {
  const { ref, className } = useReveal('', { early: true });
  const closeToc = (e) => {
    const details = e.currentTarget.closest('details');
    if (details) details.open = false;
  };

  return (
    <article aria-labelledby={id} className="w-full overflow-x-clip font-sans [overflow-wrap:anywhere] sm:[overflow-wrap:break-word]">
      <header ref={ref} className={`${className} w-full overflow-hidden bg-[#f3f8ec]`}>
        <div className="rv-tile rv-up mx-auto max-w-[1440px] px-5 py-9 sm:px-6 md:px-8 md:py-14 xl:px-9 xl:py-[64px]">
          <p className="text-[15px] leading-snug font-medium text-[#df661a] md:text-lg xl:text-[20px]">{doc.eyebrow}</p>
          <h1 id={id} className="mt-3 font-sora text-[28px] leading-[1.2] font-bold text-[#0b354d] sm:text-[32px] md:text-[38px] xl:text-[46px] xl:leading-[56px]">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-[900px] text-base leading-[1.6] text-[#4b4b4b] md:text-xl md:leading-[1.55] xl:text-[22px] xl:leading-[34px]">{doc.intro}</p>
          <p className="mt-5 text-sm font-medium text-[#54881b] md:text-base">
            Last updated: <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time>
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 py-8 sm:px-6 md:px-8 md:py-12 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-16 xl:px-9 xl:py-[70px]">
        <nav aria-label={`${doc.title} contents`} className="lg:sticky lg:top-28 lg:self-start">
          {/* phone and tablet: collapsible */}
          <details className="group rounded-xl border border-[#dbe8c9] bg-[#f9fcf5] lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-sora text-base font-semibold text-[#0b354d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0] [&::-webkit-details-marker]:hidden">
              On this page
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-[#54881b] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 7.5 5 5 5-5" />
              </svg>
            </summary>
            <div className="max-h-[60vh] overflow-y-auto px-4 pb-4">
              <TocList sections={doc.sections} onPick={closeToc} />
            </div>
          </details>

          {/* desktop: always open, sticky */}
          <div className="hidden lg:block">
            <p className="font-sora text-base font-semibold text-[#0b354d]">On this page</p>
            <div className="mt-3 border-l-2 border-[#dbe8c9] pl-4 lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto">
              <TocList sections={doc.sections} />
            </div>
          </div>
        </nav>

        <div className="max-w-[860px]">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24 border-b border-[#e6e6e6] py-6 first:pt-0 last:border-b-0 md:scroll-mt-28 md:py-9">
              <h2 id={`${s.id}-title`} className="font-sora text-xl leading-[1.3] font-semibold text-[#093044] sm:text-[22px] md:text-[26px]">
                <span className="mr-2 text-[#7bb441]">{i + 1}.</span>
                {s.title}
              </h2>
              {s.paras?.map((p) => (
                <p key={p} className="mt-3 text-[15px] leading-[1.7] text-[#3d3d3d] sm:text-base md:mt-3.5 md:text-[17px]">
                  <RichText text={p} />
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[#3d3d3d] marker:text-[#7bb441] sm:pl-6 sm:text-base md:mt-3.5 md:text-[17px]">
                  {s.bullets.map((b) => (
                    <li key={b}>
                      <RichText text={b} />
                    </li>
                  ))}
                </ul>
              )}
              {s.after?.map((p) => (
                <p key={p} className="mt-3 text-[15px] leading-[1.7] text-[#3d3d3d] sm:text-base md:mt-3.5 md:text-[17px]">
                  <RichText text={p} />
                </p>
              ))}
            </section>
          ))}

          {related && (
            <aside aria-label="Related pages" className="mt-8 rounded-2xl bg-[#f3f8ec] p-5 sm:p-6 md:mt-10 md:p-8">
              <p className="font-sora text-lg font-semibold text-[#0b354d] md:text-xl">{related.heading}</p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {related.links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#54881b] px-5 py-2.5 text-center text-[15px] font-medium text-[#3f6a12] transition-colors hover:bg-[#54881b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a6fb0]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
}
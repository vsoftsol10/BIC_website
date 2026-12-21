// import { useEffect, useRef, useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { footerLinks } from '../../data/navLinks';
// import footerLogo from '../../assets/images/logo-footer.png';
// import { cn } from '../../utils/cn';

// // Phones: 2 columns, tablets: 3, desktop (lg+): five columns in one row. All styling is Tailwind.
// // Two bands fade in as they scroll into view, each column of the band one step after the previous
// // (0 / .11 / .22 / .33 / .44 s), exactly like the prototype.

// const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// // returns [ref, shown]. `margin` is the IntersectionObserver rootMargin (the main band waits until
// // 8% of the screen is above its top edge; the thin copyright band shows as soon as it is visible).
// function useReveal(margin) {
//   const ref = useRef(null);
//   const [shown, setShown] = useState(() => reducedMotion());

//   useEffect(() => {
//     if (shown || !ref.current) return undefined;
//     const io = new IntersectionObserver(
//       (entries) => {
//         if (entries.some((e) => e.isIntersecting)) {
//           setShown(true);
//           io.disconnect();
//         }
//       },
//       { rootMargin: margin },
//     );
//     io.observe(ref.current);
//     return () => io.disconnect();
//   }, [shown, margin]);

//   return [ref, shown];
// }

// const ICON = 'size-4 fill-none stroke-white stroke-[1.7]';
// const Phone = () => (
//   <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
//   </svg>
// );
// const Pin = () => (
//   <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
//     <circle cx="12" cy="10" r="3" />
//   </svg>
// );
// const Mail = () => (
//   <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
//     <path d="m22 7-10 7L2 7" />
//   </svg>
// );
// const Arrow = () => (
//   <svg className="size-3.5 fill-none stroke-white stroke-[1.8] xl:size-[18px]" viewBox="0 0 14 14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M1.5 12.5 12 2M4 1.5h8.5V10" />
//   </svg>
// );

// const Ring = ({ children }) => (
//   <span className="grid size-[38px] place-items-center rounded-full border-[1.5px] border-[#16460d] xl:size-10">{children}</span>
// );

// // shared look of the text links / contact lines (soft dark highlight on hover)
// const HOVER = 'rounded px-1 py-0.5 transition-[background,transform] duration-150 hover:bg-black/8 focus-visible:bg-black/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985]';
// const HEAD = 'mb-2.5 text-lg leading-tight font-semibold text-[#00181c] xl:text-[22px]';

// // The prototype footer starts completely white. Its five tiles (picture of the gradient + text together) fade in
// // left to right, 0.11s apart. Here the gradient is always painted behind, and a white "curtain" strip sits on top of
// // each tile's area and fades OUT at the same time as that tile's text fades IN: same look, and it works at any width.
// // [left %, width %] of the prototype tiles (0-520-650-880-1075-1440 of 1440)
// const TILES = [[0, 36.11], [36.11, 9.03], [45.14, 15.97], [61.11, 13.54], [74.65, 25.35]];
// const CURTAIN = 'pointer-events-none absolute z-[5] bg-white transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

// export default function Footer() {
//   const { pathname } = useLocation();
//   const [mainRef, mainIn] = useReveal('0px 0px -8% 0px');
//   const [copyRef, copyIn] = useReveal('0px');
//   const [anim] = useState(() => !reducedMotion());

//   // a link to the page you are already on scrolls to the top instead
//   const goTo = (e, to) => {
//     if (to === pathname) {
//       e.preventDefault();
//       window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
//     }
//   };

//   // fade-in for one column: `step` 0..4 -> 0 / .11 / .22 / .33 / .44 s delay
//   const fade = (shown, step) => ({
//     className: cn(
//       anim && 'transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
//       anim && !shown && 'opacity-0',
//     ),
//     style: anim ? { transitionDelay: `${step * 0.11}s` } : undefined,
//   });

//   const column = (title, items, step) => (
//     <div {...fade(mainIn, step)}>
//       <h2 className={HEAD}>{title}</h2>
//       {items.map((it) => (
//         <Link key={it.label} to={it.to} className={cn('block py-1.5 text-base leading-snug xl:text-[18px]', HOVER)} onClick={(e) => goTo(e, it.to)}>
//           {it.label}
//         </Link>
//       ))}
//     </div>
//   );

//   const social = 'grid place-items-center rounded p-1 transition-[background,transform] duration-150 hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

//   return (
//     <footer className="overflow-hidden bg-[linear-gradient(180deg,#80b044_0%,#80b044_42%,#0b679d_100%)] font-sans text-white lg:bg-[linear-gradient(90deg,#80b044,#0b679d)]">
//       {/* main band: five columns fade in one after another */}
//       <div ref={mainRef} className="relative">
//         {anim && TILES.map(([left, width], i) => (
//           <span
//             key={left}
//             aria-hidden="true"
//             className={cn(CURTAIN, 'inset-y-0', mainIn && 'opacity-0')}
//             style={{ left: `${left}%`, width: `calc(${width}% + 1px)`, transitionDelay: `${i * 0.11}s` }}
//           />
//         ))}
//       <div
//         className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-8 px-5 pt-9 pb-7 md:grid-cols-3 md:gap-x-6 md:px-8 md:pt-11 md:pb-9 lg:grid-cols-[3.2fr_1fr_1.5fr_1.2fr_1.9fr] lg:gap-x-5 lg:px-6 xl:px-[22px]"
//       >
//         <div style={fade(mainIn, 0).style} className={cn('col-span-full grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3.5 gap-y-3.5 lg:col-span-1', fade(mainIn, 0).className)}>
//           <img className="col-span-full h-auto w-[150px] md:w-[170px] xl:w-[190px]" src={footerLogo} alt="BIC - Barani Infratech & Construction" />
//           <p className="col-span-full text-[15px] leading-normal md:text-base xl:text-[18px]">
//             Building, powering and protecting a sustainable future{' '}
//             through integrated energy and infrastructure solutions.
//           </p>
//           <Ring><Phone /></Ring>
//           <a className={cn('text-base leading-normal xl:text-[18px]', HOVER)} href="tel:+919566941338">+91 95669 41338</a>
//           <Ring><Pin /></Ring>
//           <p className="px-1 py-0.5 text-base leading-normal xl:text-[18px]">
//             #1-7/7, Main Road, J.J Nagar, Kayathar,{' '}
//             Thoothukudi District, Tamil Nadu – 628952.
//           </p>
//           <Ring><Mail /></Ring>
//           <a className={cn('text-base leading-normal [overflow-wrap:anywhere] xl:text-[18px]', HOVER)} href="mailto:baraniinfratech@gmail.com">baraniinfratech@gmail.com.</a>
//         </div>

//         {column('Explore', footerLinks.explore, 1)}
//         {column('Legal', footerLinks.legal, 2)}
//         {column('Locations', footerLinks.locations, 3)}

//         <div style={fade(mainIn, 4).style} className={cn('col-span-full lg:col-span-1', fade(mainIn, 4).className)}>
//           <h2 className={cn(HEAD, 'text-xl text-white xl:text-[22px]')}>Let's Move Energy Forward.</h2>
//           <p className="mb-4 text-base leading-snug xl:text-[18px]">Have an opportunity to explore?</p>
//           <Link
//             to="/contact"
//             className="flex h-[54px] w-full max-w-[320px] items-center justify-center gap-4 rounded bg-orange text-lg font-semibold tracking-[0.5px] text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:brightness-[0.92] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985] md:w-auto md:max-w-none md:px-7 lg:w-full xl:h-[58px] xl:text-[21px]"
//             onClick={(e) => goTo(e, '/contact')}
//           >
//             <span>Send Enquiry</span>
//             <Arrow />
//           </Link>
//           <ul className="m-0 mt-5 flex list-none items-center gap-4 p-0">
//             <li>
//               <a href="#" aria-label="Instagram" className={social} onClick={(e) => e.preventDefault()}>
//                 <svg className="size-6 fill-white" viewBox="0 0 20 20" aria-hidden="true">
//                   <path fillRule="evenodd" d="M6 0h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6zm4 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
//                 </svg>
//               </a>
//             </li>
//             <li>
//               <a href="#" aria-label="Facebook" className={social} onClick={(e) => e.preventDefault()}>
//                 <svg className="size-[22px] fill-white" viewBox="0 0 18 18" aria-hidden="true">
//                   <path fillRule="evenodd" d="M9 0a9 9 0 1 0 0 18A9 9 0 0 0 9 0zm1.1 18v-6.6h2l.4-2.4h-2.4V7.6c0-.7.3-1.2 1.3-1.2h1.2V4.2s-1-.2-2-.2C8.5 4 7.6 5.200 7.600 7.100V9H5.500v2.400h2.100V18z" />
//                 </svg>
//               </a>
//             </li>
//             <li>
//               <a href="#" aria-label="LinkedIn" className={social} onClick={(e) => e.preventDefault()}>
//                 <svg className="size-[22px] fill-white" viewBox="0 0 18 18" aria-hidden="true">
//                   <path fillRule="evenodd" d="M1 0h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1zm1.600 7v8h2.500V7zM3.850 3a1.450 1.450 0 1 0 0 2.900 1.450 1.450 0 0 0 0-2.900zM7 7v8h2.500v-4.200c0-1.100.5-1.700 1.300-1.700.8 0 1.200.6 1.200 1.700V15h2.500v-4.800c0-2-1-3.300-2.800-3.300-1 0-1.700.5-2.200 1.200V7z" />
//                 </svg>
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>
//       </div>

//       {/* thin divider + copyright band (fades in the same way, as soon as it appears on screen) */}
//       <div ref={copyRef} className="relative">
//         {anim && <span aria-hidden="true" className={cn(CURTAIN, 'inset-0', copyIn && 'opacity-0')} />}
//         <div className="border-t border-white/35">
//         <p className={cn('relative z-10 px-4 py-4 text-center text-sm font-medium md:text-[15px] xl:py-5 xl:text-lg', fade(copyIn, 0).className)} style={fade(copyIn, 0).style}>
//           &copy; {new Date().getFullYear()} Barani Group. All Rights Reserved.
//         </p>
//         </div>
//       </div>
//     </footer>
//   );
// }


import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { footerLinks } from '../../data/navLinks';
import footerLogo from '../../assets/images/logo-footer.png';
import { cn } from '../../utils/cn';

// Phones: 2 columns, tablets: 3, desktop (lg+): five columns in one row. All styling is Tailwind.
// Two bands fade in as they scroll into view, each column of the band one step after the previous
// (0 / .11 / .22 / .33 / .44 s), exactly like the prototype.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// returns [ref, shown]. `margin` is the IntersectionObserver rootMargin (the main band waits until
// 8% of the screen is above its top edge; the thin copyright band shows as soon as it is visible).
function useReveal(margin) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => reducedMotion());

  useEffect(() => {
    if (shown || !ref.current) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown, margin]);

  return [ref, shown];
}

const ICON = 'size-4 fill-none stroke-white stroke-[1.7]';
const Phone = () => (
  <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const Pin = () => (
  <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const Mail = () => (
  <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
    <path d="m22 7-10 7L2 7" />
  </svg>
);
const Arrow = () => (
  <svg className="size-3.5 fill-none stroke-white stroke-[1.8] xl:size-[18px]" viewBox="0 0 14 14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.5 12.5 12 2M4 1.5h8.5V10" />
  </svg>
);

const Ring = ({ children }) => (
  <span className="grid size-[38px] place-items-center rounded-full border-[1.5px] border-[#16460d] xl:size-10">{children}</span>
);

// shared look of the text links / contact lines (soft dark highlight on hover)
const HOVER = 'rounded px-1 py-0.5 transition-[background,transform] duration-150 hover:bg-black/8 focus-visible:bg-black/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985]';
const HEAD = 'mb-2.5 text-lg leading-tight font-semibold text-[#00181c] xl:text-[22px]';

// The prototype footer starts completely white. Its five tiles (picture of the gradient + text together) fade in
// left to right, 0.11s apart. Here the gradient is always painted behind, and a white "curtain" strip sits on top of
// each tile's area and fades OUT at the same time as that tile's text fades IN: same look, and it works at any width.
// [left %, width %] of the prototype tiles (0-520-650-880-1075-1440 of 1440)
const TILES = [[0, 36.11], [36.11, 9.03], [45.14, 15.97], [61.11, 13.54], [74.65, 25.35]];
const CURTAIN = 'pointer-events-none absolute z-[5] bg-white transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

export default function Footer() {
  const { pathname } = useLocation();
  const [mainRef, mainIn] = useReveal('0px 0px -8% 0px');
  const [copyRef, copyIn] = useReveal('0px');
  const [anim] = useState(() => !reducedMotion());

  // a link to the page you are already on scrolls to the top instead
  const goTo = (e, to) => {
    if (to === pathname) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  };

  // fade-in for one column: `step` 0..4 -> 0 / .11 / .22 / .33 / .44 s delay
  const fade = (shown, step) => ({
    className: cn(
      anim && 'transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
      anim && !shown && 'opacity-0',
    ),
    style: anim ? { transitionDelay: `${step * 0.11}s` } : undefined,
  });

  const column = (title, items, step) => (
    <div {...fade(mainIn, step)}>
      <h2 className={HEAD}>{title}</h2>
      {items.map((it) => (
        <Link key={it.label} to={it.to} className={cn('block py-1.5 text-base leading-snug xl:text-[18px]', HOVER)} onClick={(e) => goTo(e, it.to)}>
          {it.label}
        </Link>
      ))}
    </div>
  );

  const social = 'grid place-items-center rounded p-1 transition-[background,transform] duration-150 hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

  return (
    <footer className="overflow-hidden bg-[linear-gradient(180deg,#80b044_0%,#80b044_42%,#0b679d_100%)] font-sans text-white lg:bg-[linear-gradient(90deg,#80b044,#0b679d)]">
      {/* main band: five columns fade in one after another */}
      <div ref={mainRef} className="relative">
        {anim && TILES.map(([left, width], i) => (
          <span
            key={left}
            aria-hidden="true"
            className={cn(CURTAIN, 'inset-y-0', mainIn && 'opacity-0')}
            style={{ left: `${left}%`, width: `calc(${width}% + 1px)`, transitionDelay: `${i * 0.11}s` }}
          />
        ))}
      <div
        className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-8 px-5 pt-9 pb-7 md:grid-cols-3 md:gap-x-6 md:px-8 md:pt-11 md:pb-9 lg:grid-cols-[3.2fr_1fr_1.5fr_1.2fr_1.9fr] lg:gap-x-5 lg:px-6 xl:px-[22px]"
      >
        <div style={fade(mainIn, 0).style} className={cn('col-span-full grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3.5 gap-y-3.5 lg:col-span-1', fade(mainIn, 0).className)}>
          <img className="col-span-full h-auto w-[150px] md:w-[170px] xl:w-[190px]" src={footerLogo} alt="BIC - Barani Infratech & Construction" />
          <p className="col-span-full text-[15px] leading-normal md:text-base xl:text-[18px]">
            Building, powering and protecting a sustainable future{' '}
            through integrated energy and infrastructure solutions.
          </p>
          <Ring><Phone /></Ring>
          <a className={cn('text-base leading-normal xl:text-[18px]', HOVER)} href="tel:+919566941338">+91 95669 41338</a>
          <Ring><Pin /></Ring>
          <p className="px-1 py-0.5 text-base leading-normal xl:text-[18px]">
            #1-7/7, Main Road, J.J Nagar, Kayathar,{' '}
            Thoothukudi District, Tamil Nadu – 628952.
          </p>
          <Ring><Mail /></Ring>
          <a className={cn('text-base leading-normal [overflow-wrap:anywhere] xl:text-[18px]', HOVER)} href="mailto:baraniinfratech@gmail.com">baraniinfratech@gmail.com.</a>
        </div>

        {column('Explore', footerLinks.explore, 1)}
        {column('Legal', footerLinks.legal, 2)}
        {column('Locations', footerLinks.locations, 3)}

        <div style={fade(mainIn, 4).style} className={cn('col-span-full lg:col-span-1', fade(mainIn, 4).className)}>
          <h2 className={cn(HEAD, 'text-xl text-white xl:text-[22px]')}>Let's Move Energy Forward.</h2>
          <p className="mb-4 text-base leading-snug xl:text-[18px]">Have an opportunity to explore?</p>
          <Link
            to="/contact"
            className="flex h-[54px] w-full max-w-[320px] items-center justify-center gap-4 rounded bg-orange text-lg font-semibold tracking-[0.5px] text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:brightness-[0.92] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.985] md:w-auto md:max-w-none md:px-7 lg:w-full xl:h-[58px] xl:text-[21px]"
            onClick={(e) => goTo(e, '/contact')}
          >
            <span>Send Enquiry</span>
            <Arrow />
          </Link>
          <ul className="m-0 mt-5 flex list-none items-center gap-4 p-0">
            <li>
              <a href="https://www.instagram.com/baraniinfratech?hvrq=MXBhM2IxMHNpcWowcg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
                <svg className="size-6 fill-none stroke-white stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/share/1DWeLBha42/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}>
                <svg className="size-[22px] fill-white" viewBox="0 0 18 18" aria-hidden="true">
                  <path fillRule="evenodd" d="M9 0a9 9 0 1 0 0 18A9 9 0 0 0 9 0zm1.1 18v-6.6h2l.4-2.4h-2.4V7.6c0-.7.3-1.2 1.3-1.2h1.2V4.2s-1-.2-2-.2C8.5 4 7.6 5.200 7.600 7.100V9H5.500v2.400h2.100V18z" />
                </svg>
              </a>
            </li>
            {/* <li>
              <a href="#" aria-label="LinkedIn" className={social} onClick={(e) => e.preventDefault()}>
                <svg className="size-[22px] fill-white" viewBox="0 0 18 18" aria-hidden="true">
                  <path fillRule="evenodd" d="M1 0h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1zm1.600 7v8h2.500V7zM3.850 3a1.450 1.450 0 1 0 0 2.900 1.450 1.450 0 0 0 0-2.900zM7 7v8h2.500v-4.200c0-1.100.5-1.700 1.300-1.700.8 0 1.200.6 1.200 1.700V15h2.500v-4.800c0-2-1-3.300-2.800-3.300-1 0-1.700.5-2.200 1.200V7z" />
                </svg>
              </a>
            </li> */}
          </ul>
        </div>
      </div>
      </div>

      {/* thin divider + copyright band (fades in the same way, as soon as it appears on screen) */}
      <div ref={copyRef} className="relative">
        {anim && <span aria-hidden="true" className={cn(CURTAIN, 'inset-0', copyIn && 'opacity-0')} />}
        <div className="border-t border-white/35">
        <p className={cn('relative z-10 px-4 py-4 text-center text-sm font-medium md:text-[15px] xl:py-5 xl:text-lg', fade(copyIn, 0).className)} style={fade(copyIn, 0).style}>
          &copy; {new Date().getFullYear()} Barani Group. All Rights Reserved.
        </p>
        </div>
      </div>
    </footer>
  );
}

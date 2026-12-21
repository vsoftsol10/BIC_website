// import { CONTACT } from '../../data/contact';
// import { SOCIAL_LINKS } from '../../data/social';

// // Thin navy strip above the navbar on desktop (lg+): phone and email on the left, social icons on the right.
// // It is not sticky, so it scrolls away and only the navbar stays on screen. Phones and tablets get the
// // same contact details at the bottom of the side menu instead.
// const LINK =
//   'inline-flex items-center gap-2 rounded text-white/90 no-underline transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
// const ICON_BTN =
//   'grid size-8 place-items-center rounded-full text-white/90 transition-[background-color,color] duration-150 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white';

// const ICONS = {
//   linkedin: (
//     <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.55h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.6 4.75 6V21h-4v-4.9c0-1.2 0-2.7-1.65-2.7s-1.9 1.3-1.9 2.6V21h-4z" />
//   ),
//   facebook: (
//     <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" />
//   ),
//   instagram: (
//     <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//   ),
//   x: (
//     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//   ),
// };

// export default function TopBar() {
//   return (
//     <div className="hidden bg-navy text-[14px] text-white lg:block xl:text-[15px]">
//       <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between px-5 xl:px-9">
//         <div className="flex items-center gap-6">
//           <a href={CONTACT.phoneHref} className={LINK}>
//             <svg className="size-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//               <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
//             </svg>
//             {CONTACT.phone}
//           </a>
//           <a href={`mailto:${CONTACT.email}`} className={LINK}>
//             <svg className="size-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//               <rect x="2" y="4" width="20" height="16" rx="2" />
//               <path d="m22 7-10 6L2 7" />
//             </svg>
//             {CONTACT.email}
//           </a>
//         </div>

//         <ul className="m-0 flex list-none items-center gap-1 p-0">
//           {SOCIAL_LINKS.map((s) => (
//             <li key={s.id}>
//               <a href={s.href} className={ICON_BTN} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
//                 <svg className="size-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
//                   {ICONS[s.id]}
//                 </svg>
//               </a>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }


import { CONTACT } from '../../data/contact';
import { SOCIAL_LINKS } from '../../data/social';

// Thin navy strip above the navbar on desktop (lg+): phone and email on the left, social icons on the right.
// It is not sticky, so it scrolls away and only the navbar stays on screen. Phones and tablets get the
// same contact details at the bottom of the side menu instead.
const LINK =
  'inline-flex items-center gap-2 rounded text-white/90 no-underline transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
// Email shown in the header
const EMAIL = 'info@baraniinfratech.com';
const ICON_BTN =
  'grid size-8 place-items-center rounded-full text-white/90 transition-[background-color,color] duration-150 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white';

const ICONS = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.55h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.6 4.75 6V21h-4v-4.9c0-1.2 0-2.7-1.65-2.7s-1.9 1.3-1.9 2.6V21h-4z" />
  ),
  facebook: (
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" />
  ),
  instagram: (
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
  ),
  x: (
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  ),
};

export default function TopBar() {
  return (
    <div className="hidden bg-navy text-[14px] text-white lg:block xl:text-[15px]">
      <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between px-5 xl:px-9">
        <div className="flex items-center gap-6">
          <a href={CONTACT.phoneHref} className={LINK}>
            <svg className="size-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            {CONTACT.phone}
          </a>
          <a href={`mailto:${EMAIL}`} className={LINK}>
            <svg className="size-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            {EMAIL}
          </a>
        </div>

        <ul className="m-0 flex list-none items-center gap-1 p-0">
          {/* LinkedIn is hidden in the header */}
          {SOCIAL_LINKS.filter((s) => s.id !== 'linkedin').map((s) => (
            <li key={s.id}>
              <a href={s.href} className={ICON_BTN} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                <svg className="size-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[s.id]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
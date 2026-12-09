import { CONTACT } from '../../data/contact';

const ICON = 'size-[15px] fill-none stroke-[#2f9be8] stroke-[1.7]';
const RING = 'flex size-8 flex-none items-center justify-center rounded-full border-[1.5px] border-[#f07a2a]';

const Phone = () => (
  <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const Pin = () => (
  <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const Mail = () => (
  <svg className={ICON} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

// Left column: heading, short intro and the three contact details (phone, address, email).
export default function ContactInfo() {
  const linkClass = 'transition-colors duration-150 hover:text-[#0e80c4] focus-visible:text-[#0e80c4]';
  return (
    <div className="max-w-[520px]">
      <h1 id="contact-title" className="font-[family-name:Lato,Inter,sans-serif] text-[30px] leading-[1.18] font-bold text-[#0b354b] md:text-[34px] xl:text-[38px] xl:leading-[44px]">
        {CONTACT.title}
      </h1>
      <p className="mt-4 text-lg leading-snug text-[#4b4b4b] md:text-xl xl:mt-5 xl:text-[24px] xl:leading-[29px]">{CONTACT.intro}</p>

      <address className="mt-6 flex flex-col gap-[18px] text-base leading-[22px] text-[#4c4c4c] not-italic xl:mt-[30px] xl:text-[18px]">
        <div className="flex items-center gap-[11px]">
          <span className={RING}><Phone /></span>
          <a className={linkClass} href={CONTACT.phoneHref}>{CONTACT.phone}</a>
        </div>
        <div className="flex items-center gap-[11px]">
          <span className={RING}><Pin /></span>
          <p>
            {CONTACT.address[0]} <br className="hidden sm:block" />
            {CONTACT.address[1]}
          </p>
        </div>
        <div className="flex items-center gap-[11px]">
          <span className={RING}><Mail /></span>
          <a className={`${linkClass} [overflow-wrap:anywhere]`} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </address>
    </div>
  );
}

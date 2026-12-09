import usePageTitle from '../hooks/usePageTitle';
import useReveal from '../hooks/useReveal';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';

// Contact page. Animation (same as the prototype): both columns fade in once, the form .11s after the text.
// Spacing: the band ends with normal padding under the form, so the footer follows the form closely.
export default function Contact() {
  usePageTitle('Contact');
  const { ref, className } = useReveal();

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="contact-title">
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-8 px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-14 lg:grid-cols-2 lg:gap-8 xl:grid-cols-[1fr_696px] xl:gap-[40px] xl:px-[49px] xl:pt-[84px] xl:pb-16`}
      >
        <div className="rv-tile rv-fade xl:pt-2" style={{ '--d': '0s' }}>
          <ContactInfo />
        </div>
        <div className="rv-tile rv-fade" style={{ '--d': '0.11s' }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

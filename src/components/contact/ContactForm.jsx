// import { useRef, useState } from 'react';
// import { CONTACT, CONTACT_FIELDS } from '../../data/contact';

// // Same checks as the prototype
// const RE_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// const RE_TEL = /^(\+?91[\s-]?)?[6-9]\d{9}$/;

// function check(field, value) {
//   if (field.required && !value) return 'Please fill out this field.';
//   if (value && field.type === 'email' && !RE_MAIL.test(value)) return 'Enter a valid email address.';
//   if (value && field.type === 'tel' && !RE_TEL.test(value.replace(/[\s()-]/g, ''))) return 'Enter a valid 10-digit mobile number.';
//   if (value && field.name === 'name' && value.length < 2) return 'Enter your full name.';
//   return '';
// }

// const BOX =
//   'block w-full rounded-xl border bg-white px-[11px] text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-[#4d4d4d] focus:border-[#0a74c9] focus:shadow-[0_0_0_1px_#0a74c9] md:text-lg xl:text-xl';

// // "Start a Conversation" card. Validation happens on submit and every message is shown under its field.
// // Layout note: the card ends right after the button and the page adds only normal bottom spacing
// // (the prototype's huge empty area below the form and its oversized button are not copied).
// export default function ContactForm() {
//   const formRef = useRef(null);
//   const [errors, setErrors] = useState({});
//   const [sent, setSent] = useState(false);

//   const clear = (name) => {
//     setSent(false);
//     setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
//   };

//   const onSubmit = (event) => {
//     event.preventDefault();
//     const data = Object.fromEntries(
//       CONTACT_FIELDS.map((f) => [f.name, String(new FormData(event.currentTarget).get(f.name) || '').trim()]),
//     );
//     const next = {};
//     CONTACT_FIELDS.forEach((f) => {
//       const message = check(f, data[f.name]);
//       if (message) next[f.name] = message;
//     });
//     setErrors(next);
//     const first = CONTACT_FIELDS.find((f) => next[f.name]);
//     if (first) {
//       setSent(false);
//       formRef.current.elements[first.name].focus();
//       return;
//     }
//     // TODO: send `data` to the backend / email service when the client confirms where enquiries should go.
//     formRef.current.reset();
//     setSent(true);
//   };

//   return (
//     <div className="rounded-xl border-2 border-[#121927] bg-white p-3 xl:p-[11px]">
//       <h2 id="contact-form-title" className="font-sora text-2xl leading-tight font-bold text-[#0e354f] md:text-[30px] xl:text-[36px]">
//         {CONTACT.formTitle}
//       </h2>

//       <form
//         ref={formRef}
//         noValidate
//         onSubmit={onSubmit}
//         aria-labelledby="contact-form-title"
//         className="mt-4 xl:mt-[22px]"
//       >
//         <div className="grid grid-cols-1 gap-x-[11px] gap-y-4 sm:grid-cols-2 xl:gap-y-[35px]">
//           {CONTACT_FIELDS.map((f) => {
//             const id = `contact-${f.name}`;
//             const error = errors[f.name];
//             const common = {
//               id,
//               name: f.name,
//               placeholder: f.label,
//               autoComplete: f.autoComplete,
//               onInput: () => clear(f.name),
//               'aria-required': f.required || undefined,
//               'aria-invalid': error ? 'true' : undefined,
//               'aria-describedby': error ? `${id}-error` : undefined,
//               className: `${BOX} ${error ? 'border-[#d93025] outline outline-2 outline-[#d93025]' : 'border-[#d3d3d3]'}`,
//             };
//             return (
//               <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
//                 <label htmlFor={id} className="sr-only">
//                   {f.label}
//                   {f.required ? ' (required)' : ''}
//                 </label>
//                 {f.type === 'textarea' ? (
//                   <textarea {...common} rows={4} className={`${common.className} h-[120px] resize-none pt-[18px] xl:h-[110px] xl:pt-[40px]`} />
//                 ) : (
//                   <input {...common} type={f.type} className={`${common.className} h-[52px] xl:h-[60px]`} />
//                 )}
//                 {error && (
//                   <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-[#d93025]">
//                     {error}
//                   </p>
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end xl:mt-[22px]">
//           {sent && (
//             <p role="status" className="text-sm text-[#2e7d32] sm:mr-auto md:text-base">
//               {CONTACT.success}
//             </p>
//           )}
//           <button
//             type="submit"
//             className="inline-flex h-12 items-center justify-center rounded-md bg-[#0e80c4] px-8 font-[family-name:Lato,Inter,sans-serif] text-lg font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#0e80c4] active:scale-[0.97] motion-reduce:transition-none sm:min-w-[190px]"
//           >
//             {CONTACT.submit}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }





import { useRef, useState } from 'react';
import { CONTACT, CONTACT_FIELDS } from '../../data/contact';

// Same checks as the prototype
const RE_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RE_TEL = /^(\+?91[\s-]?)?[6-9]\d{9}$/;

function check(field, value) {
  if (field.required && !value) return 'Please fill out this field.';
  if (value && field.type === 'email' && !RE_MAIL.test(value)) return 'Enter a valid email address.';
  if (value && field.type === 'tel' && !RE_TEL.test(value.replace(/[\s()-]/g, ''))) return 'Enter a valid 10-digit mobile number.';
  if (value && field.name === 'name' && value.length < 2) return 'Enter your full name.';
  return '';
}

const BOX =
  'block w-full rounded-xl border bg-white px-[11px] text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-[#4d4d4d] focus:border-[#0a74c9] focus:shadow-[0_0_0_1px_#0a74c9] md:text-lg xl:text-xl';

// "Start a Conversation" card. Validation happens on submit and every message is shown under its field.
// Layout note: the card ends right after the button and the page adds only normal bottom spacing
// (the prototype's huge empty area below the form and its oversized button are not copied).
export default function ContactForm() {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState('');

  const clear = (name) => {
    setSent(false);
    setFailed('');
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const website = event.currentTarget.elements.website.value; // honeypot
    const data = Object.fromEntries(
      CONTACT_FIELDS.map((f) => [f.name, String(new FormData(event.currentTarget).get(f.name) || '').trim()]),
    );
    const next = {};
    CONTACT_FIELDS.forEach((f) => {
      const message = check(f, data[f.name]);
      if (message) next[f.name] = message;
    });
    setErrors(next);
    const first = CONTACT_FIELDS.find((f) => next[f.name]);
    if (first) {
      setSent(false);
      formRef.current.elements[first.name].focus();
      return;
    }
    setSending(true);
    setSent(false);
    setFailed('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, website }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error(result.error || 'Could not send your enquiry. Please try again.');
      formRef.current?.reset();
      setSent(true);
    } catch (err) {
      // fetch throws TypeError when the network is down
      setFailed(err instanceof TypeError ? 'Network error. Please try again.' : err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-xl border-2 border-[#121927] bg-white p-3 xl:p-[11px]">
      <h2 id="contact-form-title" className="font-sora text-2xl leading-tight font-bold text-[#0e354f] md:text-[30px] xl:text-[36px]">
        {CONTACT.formTitle}
      </h2>

      <form
        ref={formRef}
        noValidate
        onSubmit={onSubmit}
        aria-labelledby="contact-form-title"
        className="mt-4 xl:mt-[22px]"
      >
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="grid grid-cols-1 gap-x-[11px] gap-y-4 sm:grid-cols-2 xl:gap-y-[35px]">
          {CONTACT_FIELDS.map((f) => {
            const id = `contact-${f.name}`;
            const error = errors[f.name];
            const common = {
              id,
              name: f.name,
              placeholder: f.label,
              autoComplete: f.autoComplete,
              onInput: () => clear(f.name),
              'aria-required': f.required || undefined,
              'aria-invalid': error ? 'true' : undefined,
              'aria-describedby': error ? `${id}-error` : undefined,
              className: `${BOX} ${error ? 'border-[#d93025] outline outline-2 outline-[#d93025]' : 'border-[#d3d3d3]'}`,
            };
            return (
              <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                <label htmlFor={id} className="sr-only">
                  {f.label}
                  {f.required ? ' (required)' : ''}
                </label>
                {f.type === 'textarea' ? (
                  <textarea {...common} rows={4} className={`${common.className} h-[120px] resize-none pt-[18px] xl:h-[110px] xl:pt-[40px]`} />
                ) : (
                  <input {...common} type={f.type} className={`${common.className} h-[52px] xl:h-[60px]`} />
                )}
                {error && (
                  <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-[#d93025]">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end xl:mt-[22px]">
          {sent && (
            <p role="status" className="text-sm text-[#2e7d32] sm:mr-auto md:text-base">
              {CONTACT.success}
            </p>
          )}
          {failed && (
            <p role="alert" className="text-sm text-[#d93025] sm:mr-auto md:text-base">
              {failed}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="inline-flex h-12 items-center justify-center rounded-md bg-[#0e80c4] px-8 font-[family-name:Lato,Inter,sans-serif] text-lg font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#0e80c4] active:scale-[0.97] motion-reduce:transition-none sm:min-w-[190px]"
          >
            {sending ? 'Sending…' : CONTACT.submit}
          </button>
        </div>
      </form>
    </div>
  );
}
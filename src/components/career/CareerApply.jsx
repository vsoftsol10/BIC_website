import { useEffect, useRef, useState } from 'react';
import useReveal from '../../hooks/useReveal';
import { APPLY_TYPES, CAREER_APPLY, CAREER_FIELDS } from '../../data/careers';

// Same checks as the Contact form
const RE_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RE_TEL = /^(\+?91[\s-]?)?[6-9]\d{9}$/;
const RE_FILE = /\.(pdf|docx?)$/i;

function check(field, value, file) {
  if (field.type === 'file') {
    if (!file) return field.required ? 'Please attach your resume.' : '';
    if (!RE_FILE.test(file.name)) return 'Attach a PDF, DOC or DOCX file.';
    if (file.size > CAREER_APPLY.maxFileMb * 1024 * 1024) return `File is too large. Maximum size is ${CAREER_APPLY.maxFileMb} MB.`;
    return '';
  }
  if (field.required && !value) return field.type === 'select' ? 'Please choose one option.' : 'Please fill out this field.';
  if (value && field.type === 'email' && !RE_MAIL.test(value)) return 'Enter a valid email address.';
  if (value && field.type === 'tel' && !RE_TEL.test(value.replace(/[\s()-]/g, ''))) return 'Enter a valid 10-digit mobile number.';
  if (value && field.name === 'name' && value.length < 2) return 'Enter your full name.';
  return '';
}

const BOX =
  'block w-full rounded-xl border bg-white px-[11px] text-base text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-[#4d4d4d] focus:border-[#0a74c9] focus:shadow-[0_0_0_1px_#0a74c9] md:text-lg xl:text-xl';

const EMPTY = { name: '', email: '', phone: '', applying: '', role: '', location: '', message: '' };

// "Apply or send your resume": short notes on the left, the application form in a card on the right.
// Animation (same as the prototype): both sides fade in once, the form .11s after the text.
// When someone presses "Apply now" on a job, `picked` changes: the role and location are filled in,
// the page scrolls to the form and the name field gets the cursor.
// Phones and tablets: text above the form. Desktop (lg+): side by side.
export default function CareerApply({ picked }) {
  const { ref, className } = useReveal();
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const fileRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState('');

  useEffect(() => {
    if (!picked) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reacting to the "Apply now" press from the jobs list
    setValues((v) => ({ ...v, role: picked.job.title, location: picked.job.location, applying: 'Job' }));
    setErrors((e) => ({ ...e, role: '', location: '', applying: '' }));
    setSent(false);
    sectionRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    const t = setTimeout(() => formRef.current?.elements.name.focus({ preventScroll: true }), reduce ? 0 : 450);
    return () => clearTimeout(t);
  }, [picked]);

  const clear = (name) => {
    setSent(false);
    setFailed('');
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  };

  const onChange = (name) => (event) => {
    const { value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    clear(name);
  };

  const onFile = (event) => {
    setFile(event.target.files[0] || null);
    clear('resume');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const next = {};
    CAREER_FIELDS.forEach((f) => {
      const message = check(f, (values[f.name] || '').trim(), file);
      if (message) next[f.name] = message;
    });
    setErrors(next);
    const first = CAREER_FIELDS.find((f) => next[f.name]);
    if (first) {
      setSent(false);
      formRef.current.elements[first.name].focus();
      return;
    }
    const body = new FormData();
    Object.entries(values).forEach(([key, value]) => body.append(key, value.trim()));
    body.append('resume', file);
    setSending(true);
    setSent(false);
    setFailed('');
    try {
      const res = await fetch('/api/career', { method: 'POST', body });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error(result.error || 'Could not send your application. Please try again.');
      setValues(EMPTY);
      setFile(null);
      if (fileRef.current) fileRef.current.value = '';
      setSent(true);
    } catch (err) {
      setFailed(err instanceof TypeError ? 'Network error. Please try again.' : err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section ref={sectionRef} id="apply" className="w-full scroll-mt-24 overflow-hidden font-sans" aria-labelledby="career-apply-title">
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-12 pb-12 md:px-8 md:pt-14 md:pb-14 lg:grid-cols-2 lg:gap-8 xl:grid-cols-[1fr_690px] xl:gap-[40px] xl:px-[49px] xl:pt-[88px] xl:pb-[72px]`}
      >
        <div className="rv-tile rv-fade" style={{ '--d': '0s' }}>
          <h2
            id="career-apply-title"
            className="max-w-[460px] font-sora text-[28px] leading-[1.2] font-bold text-black md:text-[34px] xl:text-[38px] xl:leading-[46px]"
          >
            {CAREER_APPLY.title}
          </h2>
          <ul className="mt-5 max-w-[520px] list-disc space-y-1.5 pl-6 text-lg leading-snug text-black md:text-xl xl:mt-6 xl:text-[24px] xl:leading-[28px]">
            {CAREER_APPLY.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div className="rv-tile rv-fade" style={{ '--d': '0.11s' }}>
          <div className="rounded-xl border-2 border-[#2c536f] bg-white p-3 xl:p-[11px]">
            <h3 className="sr-only">{CAREER_APPLY.formTitle}</h3>
            <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="career-apply-title">
              <div className="grid grid-cols-1 gap-x-[11px] gap-y-4 sm:grid-cols-2 xl:gap-y-[35px]">
                {CAREER_FIELDS.map((f) => {
                  const id = `career-${f.name}`;
                  const error = errors[f.name];
                  const ok = error ? 'border-[#d93025] outline outline-2 outline-[#d93025]' : 'border-[#d3d3d3]';
                  const common = {
                    id,
                    name: f.name,
                    autoComplete: f.autoComplete,
                    'aria-required': f.required || undefined,
                    'aria-invalid': error ? 'true' : undefined,
                    'aria-describedby': error ? `${id}-error` : undefined,
                  };
                  let control;
                  if (f.type === 'textarea') {
                    control = (
                      <textarea
                        {...common}
                        rows={4}
                        placeholder={f.label}
                        value={values[f.name]}
                        onChange={onChange(f.name)}
                        className={`${BOX} ${ok} h-[120px] resize-none pt-[18px] xl:h-[110px] xl:pt-[30px]`}
                      />
                    );
                  } else if (f.type === 'select') {
                    control = (
                      <select
                        {...common}
                        value={values[f.name]}
                        onChange={onChange(f.name)}
                        className={`${BOX} ${ok} h-[52px] xl:h-[60px] ${values[f.name] ? '' : 'text-[#4d4d4d]'}`}
                      >
                        <option value="">{f.label}</option>
                        {APPLY_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    );
                  } else if (f.type === 'file') {
                    control = (
                      <>
                        <input
                          {...common}
                          ref={fileRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={onFile}
                          className="peer sr-only"
                        />
                        <label
                          htmlFor={id}
                          className={`${BOX} ${ok} flex h-[52px] cursor-pointer items-center justify-between gap-3 peer-focus-visible:border-[#0a74c9] peer-focus-visible:shadow-[0_0_0_1px_#0a74c9] xl:h-[60px] ${file ? '' : 'text-[#4d4d4d]'}`}
                        >
                          <span className="truncate">{file ? file.name : f.label}</span>
                          <span className="flex-none rounded-md bg-[#e8f3fb] px-3 py-1 text-sm font-semibold text-[#0e80c4] md:text-base">
                            Choose file
                          </span>
                        </label>
                      </>
                    );
                  } else {
                    control = (
                      <input
                        {...common}
                        type={f.type}
                        placeholder={f.label}
                        value={values[f.name]}
                        onChange={onChange(f.name)}
                        className={`${BOX} ${ok} h-[52px] xl:h-[60px]`}
                      />
                    );
                  }
                  return (
                    <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                      <label htmlFor={id} className="sr-only">
                        {f.label}
                        {f.required ? ' (required)' : ''}
                      </label>
                      {control}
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
                    {CAREER_APPLY.success}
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
                  className="inline-flex h-12 items-center justify-center rounded-md bg-[#0e80c4] px-8 font-[family-name:Lato,Inter,sans-serif] text-lg font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#0e80c4] active:scale-[0.97] motion-reduce:transition-none sm:min-w-[210px]"
                >
                  {sending ? 'Sending…' : CAREER_APPLY.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

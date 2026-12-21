// Backend used both on your computer (index.js) and on Netlify (netlify/functions/api.js)
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import careerRoute from './career.js';

const { SMTP_HOST = 'smtp.hostinger.com', SMTP_USER, SMTP_PASS, MAIL_TO = SMTP_USER } = process.env;
if (!SMTP_USER || !SMTP_PASS) throw new Error('Set SMTP_USER and SMTP_PASS');

export const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: 465,
  secure: true,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

// [field, label, max length, required]
const FIELDS = [
  ['name', 'Full Name', 100, true],
  ['email', 'Email', 150, true],
  ['phone', 'Phone', 20, true],
  ['company', 'Company', 150],
  ['interest', 'Area of Interest', 150],
  ['location', 'Project Location', 150],
  ['type', 'Enquiry Type', 150],
  ['message', 'Message', 3000, true],
];

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Mail design: change colours and wording here
function buildHtml(data) {
  const rows = FIELDS.map(
    ([key, label]) => `
      <tr>
        <td style="padding:10px;border:1px solid #ddd;background:#f4f8fb;font-weight:bold;width:35%;">${label}</td>
        <td style="padding:10px;border:1px solid #ddd;white-space:pre-wrap;">${escapeHtml(data[key] || '-')}</td>
      </tr>`,
  ).join('');

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;color:#222;">
      <h2 style="margin:0;padding:16px;background:#0e354f;color:#fff;">New Website Enquiry</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
      <p style="font-size:12px;color:#777;">Sent from the BIC website contact form. Press Reply to answer ${escapeHtml(data.name)}.</p>
    </div>`;
}

export const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { error: 'Too many enquiries. Please try again later.' },
});

app.post('/api/contact', limiter, async (req, res) => {
  console.log('Form received');
  const body = req.body ?? {};
  if (body.website) return res.json({ ok: true }); // spam trap

  const data = {};
  for (const [key, label, max, required] of FIELDS) {
    const value = String(body[key] ?? '').trim();
    if ((required && !value) || value.length > max) {
      return res.status(400).json({ error: `Please check the ${label} field.` });
    }
    data[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }

  try {
    await transporter.sendMail({
      from: { name: 'BIC Website', address: SMTP_USER },
      to: MAIL_TO,
      replyTo: { name: data.name, address: data.email },
      subject: `New website enquiry from ${data.name}`,
      text: FIELDS.map(([key, label]) => `${label}: ${data[key] || '-'}`).join('\n'),
      html: buildHtml(data),
    });
    console.log('Mail sent');
    res.json({ ok: true });
  } catch (err) {
    console.error('Mail error:', err);
    res.status(500).json({ error: 'Could not send your enquiry. Please try again or call us.' });
  }
});

careerRoute(app, transporter, limiter);

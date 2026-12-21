import multer from 'multer';

const MAX_MB = 4; // Netlify limits upload size

const FIELDS = [
  ['name', 'Full Name', 100, true],
  ['email', 'Email', 150, true],
  ['phone', 'Phone', 20, true],
  ['applying', 'Applying For', 50, true],
  ['role', 'Role', 150],
  ['location', 'Location', 150],
  ['message', 'Message', 3000],
];

const upload = multer({
  storage: multer.memoryStorage(), // resume is attached to the mail, not saved on disk
  defParamCharset: 'utf8', // keeps non-English file names readable
  limits: { fileSize: MAX_MB * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => cb(null, /\.(pdf|docx?)$/i.test(file.originalname)),
}).single('resume');

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export default function careerRoute(app, transporter, limiter) {
  const { SMTP_USER, MAIL_TO = SMTP_USER } = process.env;

  app.post('/api/career', limiter, (req, res) => {
    upload(req, res, async (uploadError) => {
      console.log('Career form received');
      if (uploadError) {
        return res.status(400).json({ error: `Attach one resume up to ${MAX_MB} MB.` });
      }
      const data = {};
      for (const [key, label, max, required] of FIELDS) {
        const value = String(req.body?.[key] ?? '').trim();
        if ((required && !value) || value.length > max) {
          return res.status(400).json({ error: `Please check the ${label} field.` });
        }
        data[key] = value;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
        return res.status(400).json({ error: 'Enter a valid email address.' });
      }
      if (!req.file) return res.status(400).json({ error: 'Attach a PDF, DOC or DOCX resume.' });

      const rows = FIELDS.map(
        ([key, label]) => `<tr>
          <td style="padding:10px;border:1px solid #ddd;background:#f4f8fb;font-weight:bold;width:35%;">${label}</td>
          <td style="padding:10px;border:1px solid #ddd;white-space:pre-wrap;">${escapeHtml(data[key] || '-')}</td>
        </tr>`,
      ).join('');

      try {
        await transporter.sendMail({
          from: { name: 'BIC Website', address: SMTP_USER },
          to: MAIL_TO,
          replyTo: { name: data.name, address: data.email },
          subject: `New job application from ${data.name}`,
          text: FIELDS.map(([key, label]) => `${label}: ${data[key] || '-'}`).join('\n'),
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;color:#222;">
            <h2 style="margin:0;padding:16px;background:#0e354f;color:#fff;">New Job Application</h2>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
            <p style="font-size:12px;color:#777;">The resume is attached.</p>
          </div>`,
          attachments: [{ filename: req.file.originalname, content: req.file.buffer }],
        });
        console.log('Career mail sent to', MAIL_TO);
        res.json({ ok: true });
      } catch (err) {
        console.error('Mail error:', err);
        res.status(500).json({ error: 'Could not send your application. Please try again.' });
      }
    });
  });
}

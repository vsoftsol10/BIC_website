// Text and form fields for the Contact page. Edit the wording here only.
// SEO title / description / keywords for this page are in data/seo.js ('/contact').

export const CONTACT = {
  title: 'Let’s Build Something Great Together.',
  intro: 'Have a project in mind? Let’s explore the possibilities together.',
  phone: '+91 95669 41338',
  phoneHref: 'tel:+919566941338',
  address: ['#1-7/7, Main Road, J.J Nagar, Kayathar,', 'Thoothukudi District, Tamil Nadu – 628952.'],
  email: 'baraniinfratech@gmail.com',
  formTitle: 'Start a Conversation',
  submit: 'Submit Enquiry',
  success: 'Thank you! We have received your enquiry and will get back to you shortly.',
};

// `full: true` = spans both columns. `required` fields are checked on submit (same rules as the prototype).
export const CONTACT_FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'company', label: 'Company', type: 'text', autoComplete: 'organization' },
  { name: 'interest', label: 'Area of Interest', type: 'text' },
  { name: 'location', label: 'Project Location', type: 'text' },
  { name: 'type', label: 'Enquiry Type', type: 'text', full: true },
  { name: 'message', label: 'Tell Us About Your Project', type: 'textarea', full: true, required: true },
];

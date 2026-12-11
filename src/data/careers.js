// Text, jobs and form fields for the Career page. Edit the wording and the openings here only
// (page layout lives in components/career/).
// SEO title / description / keywords for this page are in data/seo.js ('/career').
// The job cards also feed the JobPosting structured data, so keep every entry a REAL opening
// (delete a job here when it is filled) and update `datePosted` when you add one.

export const CAREER_HERO = {
  title: 'Build your career with Barani Group',
  text: 'Build renewable energy and infrastructure projects with a team that gives you real responsibility.',
  cta: 'See current openings',
  alt: 'Four young engineers in safety lanyards looking at a laptop on a solar and wind project site',
};

export const CAREER_LEARN = {
  title: 'Learn on Live Projects',
  items: [
    {
      icon: 'sun',
      title: 'Real site exposure',
      text: 'Work alongside project teams on active sites, not classroom exercises.',
    },
    {
      icon: 'tray',
      title: 'Guided by experts',
      text: 'Learn from engineers and managers who deliver these projects every day.',
    },
    {
      icon: 'leaf',
      title: 'Skills that carry forward',
      text: 'Finish with practical experience you can build a career on.',
    },
  ],
};

export const CAREER_JOBS = {
  title: 'Current Openings',
  empty: 'No openings right now. Send your resume below and we will contact you when a suitable role opens.',
  apply: 'Apply now',
  items: [
    {
      id: 'solar-site-engineer-chennai',
      category: 'Operations & Maintenance',
      title: 'Solar Site Engineer',
      location: 'Chennai',
      region: 'Tamil Nadu',
      type: 'Full Time',
      employmentType: 'FULL_TIME',
      experience: '1 to 3 years',
      monthsExperience: 12,
      datePosted: '2026-12-09',
      description:
        'Support day-to-day site work on solar projects in Chennai: supervise installation, check quality and safety, and report progress to the project manager.',
    },
    {
      id: 'electrical-site-engineer-kayathar',
      category: 'Electrical Projects',
      title: 'Electrical Site Engineer',
      location: 'Kayathar',
      region: 'Tamil Nadu',
      type: 'Full Time',
      employmentType: 'FULL_TIME',
      experience: '1 to 3 years',
      monthsExperience: 12,
      datePosted: '2026-12-09',
      description:
        'Supervise electrical works for solar, wind and substation projects from Kayathar, including cabling, testing and commissioning support.',
    },
    {
      id: 'civil-site-engineer-kayathar',
      category: 'Civil Works',
      title: 'Civil Site Engineer',
      location: 'Kayathar',
      region: 'Tamil Nadu',
      type: 'Full Time',
      employmentType: 'FULL_TIME',
      experience: '1 to 3 years',
      monthsExperience: 12,
      datePosted: '2026-12-09',
      description:
        'Manage civil works on renewable energy sites from Kayathar: foundations, roads, culverts and control rooms, with quality checks and daily reports.',
    },
  ],
};

export const CAREER_APPLY = {
  title: 'Apply or send your resume',
  points: [
    'Internship and job applications use the same form',
    'Locations: Kayathar and Chennai',
    'We reply to shortlisted candidates directly',
  ],
  formTitle: 'Application form',
  submit: 'Submit application',
  success: 'Thank you! We have received your application and will contact you if you are shortlisted.',
  maxFileMb: 5,
};

export const APPLY_TYPES = ['Job', 'Internship'];

// `full: true` = spans both columns. `required` fields are checked on submit.
export const CAREER_FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'applying', label: 'Applying for', type: 'select', required: true },
  { name: 'role', label: 'Role', type: 'text' },
  { name: 'location', label: 'Preferred Location', type: 'text', autoComplete: 'address-level2' },
  { name: 'resume', label: 'Resume (PDF or DOC)', type: 'file', full: true, required: true },
  { name: 'message', label: 'Short Message', type: 'textarea', full: true },
];

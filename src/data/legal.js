// // Text for the Privacy Policy and Terms & Conditions pages. Edit the wording here only
// // (page layout lives in components/legal/LegalPage.jsx).
// // SEO title / description for these pages are in data/seo.js ('/privacy', '/terms').
// //
// // Content is written from the client documents (Dear Team, Management & Leadership, Business Divisions content,
// // B Square brochure). The client asked for standard wording that they will review and approve before publication.
// //
// // Section format:  { id, title, paras: [...], bullets: [...], after: [...] }
// //   paras   = paragraphs shown first, bullets = list shown next, after = paragraphs shown after the list.
// // Inside any text, {{label|/path}} makes an internal link and {{label|mailto:a@b.com}} / {{label|tel:+91...}} an external one.
// import { CONTACT } from './contact.js';

// const EMAIL = CONTACT.email;
// const HR_EMAIL = 'hr@baraniinfratech.com';
// const PHONE_2 = '+91 4632 246290';
// const BRANCH = '#48, Priya Complex, Kambar Street, Old Pallavaram, Chennai – 600 117, Tamil Nadu.';
// const REGISTERED = CONTACT.address.join(' ');

// const contactBlock = [
//   `Registered office: ${REGISTERED}`,
//   `Branch office: ${BRANCH}`,
//   `Phone: {{${CONTACT.phone}|${CONTACT.phoneHref}}} | {{${PHONE_2}|tel:+914632246290}}`,
//   `Email: {{${EMAIL}|mailto:${EMAIL}}}`,
// ];

// export const LEGAL_UPDATED = 'December 2026';
// // Same date in machine-readable form (used for <time> and structured data). Change both together.
// export const LEGAL_UPDATED_ISO = '2026-12-14';

// export const PRIVACY = {
//   eyebrow: 'Legal',
//   title: 'Privacy Policy',
//   intro:
//     'How Barani Infratech & Construction (BIC) and the Barani Group of Companies, including B Square Renewable Energy, collect, use and protect the information you share with us through this website, enquiry forms, career applications, phone, email and WhatsApp.',
//   sections: [
//     {
//       id: 'who-we-are',
//       title: 'Who We Are',
//       paras: [
//         'This website is operated by Barani Infratech & Construction (BIC) as the parent brand of the Barani Group of Companies. The group includes B Square Renewable Energy Private Limited, Ecotwist Renewable Energy Private Limited and Barani Security Services (BSS).',
//         'In this policy, “Barani Group”, “we”, “us” and “our” mean these companies. Which company handles your information depends on the service you ask about (for example land and project development, Solar EPC, Wind EPC, rooftop solar, transmission and civil works, operations and maintenance, or security services).',
//       ],
//     },
//     {
//       id: 'scope',
//       title: 'Scope of This Policy',
//       paras: [
//         'This policy applies to personal information we collect through this website, enquiry forms, career applications and our direct communications with visitors, clients, landowners, suppliers and business partners. By using the website or sending us your information, you accept the practices described here.',
//       ],
//     },
//     {
//       id: 'information-we-collect',
//       title: 'Information We Collect',
//       paras: ['We collect only what we need to answer you and run our business. Depending on how you deal with us, this may include:'],
//       bullets: [
//         'Enquiry form details: your full name, email address, phone number, company, area of interest, project location, enquiry type and the message you write.',
//         'Direct communications: the details you share when you call us, email us, message us on WhatsApp or contact us through our social media pages.',
//         'Career applications: your name, contact details, qualifications, work experience and CV when you apply by email or ask about training and internships.',
//         'Project and business information: details about your land, site, electricity needs or project that you choose to share so that we can assess and respond to your requirement.',
//         'Basic technical information: browser type, device type, pages visited and IP address, as normally recorded by web servers and hosting services when you visit a website.',
//       ],
//       after: ['Please do not send us sensitive documents (such as identity or bank documents) through the enquiry form. If we need such documents for a land or project matter, we will ask for them separately.'],
//     },
//     {
//       id: 'how-we-use',
//       title: 'How We Use Your Information',
//       paras: ['We use your information to:'],
//       bullets: [
//         'Reply to your enquiries and prepare proposals or quotations for our business divisions.',
//         'Plan and carry out the services you request, and manage our relationship with you.',
//         'Process and assess job, training and internship applications.',
//         'Keep our records and meet legal, tax, regulatory and contractual obligations.',
//         'Improve this website, its content and our services.',
//         'Protect the website and our business against misuse and fraud.',
//       ],
//       after: ['We do not use your information to make automated decisions about you, and we do not sell your personal information.'],
//     },
//     {
//       id: 'consent',
//       title: 'Consent and Legal Basis',
//       paras: [
//         'We process your personal information with your consent, which you give when you submit a form, apply for a job or contact us, and where otherwise permitted by applicable Indian law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. You may withdraw your consent at any time by contacting us (see “Your Rights and Choices” below). Withdrawing consent does not affect processing that was done before you withdrew it.',
//       ],
//     },
//     {
//       id: 'sharing',
//       title: 'Who We Share Information With',
//       paras: ['We share personal information only where it is needed and only with:'],
//       bullets: [
//         'Group companies: the companies of the Barani Group named above, so that your enquiry reaches the team responsible for the service you asked about.',
//         'Service providers: website hosting, email, communication and IT service providers who support our operations and are expected to keep your information confidential.',
//         'Clients, OEMs and project partners: only where a project you are involved in requires it and you have agreed to it.',
//         'Professional advisers and authorities: legal, financial and audit advisers, and government or regulatory bodies where the law requires it.',
//         'A successor business: in the event of a merger, restructuring or transfer of a business division, subject to this policy continuing to protect your information.',
//       ],
//     },
//     {
//       id: 'clients-projects',
//       title: 'Client Names, Logos, Testimonials and Project Details',
//       paras: [
//         'We display client names, logos, testimonials and selected project information on this website only with the permission of the client concerned, and subject to client confidentiality. If you are a client or partner and want an entry changed or removed, write to us at {{' + EMAIL + '|mailto:' + EMAIL + '}} and we will act on it promptly.',
//       ],
//     },
//     {
//       id: 'third-party',
//       title: 'Third-Party Services and Links',
//       paras: [
//         'This website may link to or embed services run by others, such as Google Maps (to show our Kayathar and Chennai offices), WhatsApp, LinkedIn, Facebook, Instagram and X (Twitter). When you use them, the provider may collect information under its own privacy policy. We do not control these services and are not responsible for their practices, so please read their policies.',
//       ],
//     },
//     {
//       id: 'cookies',
//       title: 'Cookies and Similar Technologies',
//       paras: [
//         'This website uses only the technologies needed to load and display its pages properly. It does not use cookies for advertising or for tracking you across other websites. If we add website analytics or similar tools in future, we will update this policy to say so. You can control or delete cookies at any time through your browser settings.',
//       ],
//     },
//     {
//       id: 'retention',
//       title: 'How Long We Keep Information',
//       paras: [
//         'We keep personal information only for as long as it is needed for the purpose it was collected for, to keep business and legal records, and to meet legal obligations. Enquiry details are kept while the enquiry or project is active and for a reasonable period afterwards. Career applications may be kept for future openings unless you ask us to delete them. When information is no longer needed, we delete it or make it anonymous.',
//       ],
//     },
//     {
//       id: 'security',
//       title: 'How We Protect Information',
//       paras: [
//         'We use reasonable technical and organisational measures to protect your information against unauthorised access, loss, misuse or alteration, and we limit access to the people who need it. No method of transmission over the internet or of electronic storage is completely secure, so we cannot guarantee absolute security.',
//       ],
//     },
//     {
//       id: 'rights',
//       title: 'Your Rights and Choices',
//       paras: ['Subject to applicable law, you may ask us to:'],
//       bullets: [
//         'Tell you what personal information of yours we hold and how we use it.',
//         'Correct information that is wrong or out of date.',
//         'Delete your information, where we are not required to keep it.',
//         'Stop contacting you, or withdraw a consent you gave earlier.',
//         'Address a concern or complaint about how your information is handled.',
//       ],
//       after: ['To make a request, email {{' + EMAIL + '|mailto:' + EMAIL + '}}. For career applications you can also write to {{' + HR_EMAIL + '|mailto:' + HR_EMAIL + '}}. We may need to confirm who you are before acting on a request.'],
//     },
//     {
//       id: 'children',
//       title: 'Children',
//       paras: [
//         'This website and our services are meant for businesses, landowners, institutions and adults. We do not knowingly collect personal information from children under 18. If you believe a child has sent us information, please contact us and we will delete it.',
//       ],
//     },
//     {
//       id: 'changes',
//       title: 'Changes to This Policy',
//       paras: [
//         'We may update this policy from time to time to reflect changes in our business, the website or the law. The updated version will be published on this page with a new “Last updated” date. Please check it now and then.',
//       ],
//     },
//     {
//       id: 'contact',
//       title: 'Contact Us',
//       paras: ['If you have a question about this policy or how we handle your information, please contact:', 'Barani Infratech & Construction (Barani Group of Companies)'],
//       bullets: contactBlock,
//     },
//   ],
// };

// export const TERMS = {
//   eyebrow: 'Legal',
//   title: 'Terms & Conditions',
//   intro:
//     'The terms that apply when you use the Barani Group website, send an enquiry about our solar, wind, hybrid, transmission, O&M or security services, or apply for a career opportunity with Barani Infratech & Construction (BIC).',
//   sections: [
//     {
//       id: 'acceptance',
//       title: 'Acceptance of These Terms',
//       paras: [
//         'By visiting or using this website you agree to these Terms & Conditions and to our {{Privacy Policy|/privacy}}. If you do not agree, please do not use the website.',
//       ],
//     },
//     {
//       id: 'about',
//       title: 'About the Barani Group',
//       paras: [
//         'This website is operated by Barani Infratech & Construction (BIC) as the parent brand of the Barani Group of Companies, which also includes B Square Renewable Energy Private Limited, Ecotwist Renewable Energy Private Limited and Barani Security Services (BSS). The website presents the group’s eight business divisions:',
//       ],
//       bullets: [
//         'Land & Project Development',
//         'Solar EPC',
//         'Wind EPC',
//         'Hybrid Renewable Energy Solutions',
//         'Industrial & Residential Rooftop Solar',
//         'Transmission & Civil Works',
//         'Operations & Maintenance (O&M)',
//         'Security Services',
//       ],
//       after: ['Each service is delivered by the group company responsible for that division. The company that will serve you is confirmed in the proposal, quotation or agreement we issue to you.'],
//     },
//     {
//       id: 'use',
//       title: 'Use of the Website',
//       paras: ['You may use this website for lawful purposes only, to learn about the Barani Group and to contact us. You agree not to:'],
//       bullets: [
//         'Use the website in a way that breaks any applicable law or regulation.',
//         'Send false, misleading or offensive information through the enquiry form or any other channel.',
//         'Try to gain unauthorised access to the website, its servers or any connected system.',
//         'Introduce viruses, malicious code or anything that could harm or overload the website.',
//         'Copy, scrape or collect content or contact details from the website in bulk without our written permission.',
//       ],
//     },
//     {
//       id: 'information',
//       title: 'Information on This Website',
//       paras: [
//         'The content of this website, including descriptions of services, project names, capacities, locations, years, client names and company figures, is provided for general information. We work to keep it accurate and up to date, but it may change, and project details and figures may be corrected or revised after verification against our project records. Nothing on this website is an offer, a quotation, a guarantee of performance or professional advice.',
//       ],
//     },
//     {
//       id: 'services',
//       title: 'Services and Enquiries',
//       paras: [
//         'Sending an enquiry through this website, by phone, by email or on WhatsApp does not create a contract. Any service from the Barani Group is provided only under a separate written proposal, agreement or work order accepted by the relevant group company. The scope of work, prices, timelines, payment terms, warranties and responsibilities are those stated in that document, which takes priority over this website.',
//         'Land and project development, approvals and clearances depend on landowners, government departments and other third parties. We coordinate and facilitate these activities, but we cannot guarantee their outcome or timing.',
//       ],
//     },
//     {
//       id: 'communications',
//       title: 'Your Enquiries and Communications',
//       paras: [
//         'When you contact us, you agree to give accurate and complete information, and you agree that we may contact you by phone, email or WhatsApp about your enquiry. We handle the information you send in line with our {{Privacy Policy|/privacy}}.',
//       ],
//     },
//     {
//       id: 'careers',
//       title: 'Careers',
//       paras: [
//         'Job openings, training and internship details published on this website may change or be withdrawn at any time. Sending a CV or application does not guarantee an interview, a job or an internship, and does not create an employment relationship. Applications are sent to {{' + HR_EMAIL + '|mailto:' + HR_EMAIL + '}}.',
//       ],
//     },
//     {
//       id: 'ip',
//       title: 'Intellectual Property',
//       paras: [
//         'The text, design, graphics, logos, photographs, videos and other material on this website belong to the Barani Group or are used under licence, and are protected by copyright, trademark and other laws. You may view the website and print or download pages for your own business reference. You may not copy, modify, republish, sell or use any of it for another purpose without our prior written permission.',
//         'Client and partner names, logos and trademarks shown on this website belong to their owners and are displayed with their permission. Showing them does not mean the owner endorses us beyond the project or relationship described.',
//       ],
//     },
//     {
//       id: 'third-party',
//       title: 'Third-Party Links and Services',
//       paras: [
//         'The website may link to or use third-party services such as Google Maps, WhatsApp and social media platforms. These are provided for your convenience. We do not control them and are not responsible for their content, availability or privacy practices, and your use of them is under their own terms.',
//       ],
//     },
//     {
//       id: 'disclaimer',
//       title: 'Disclaimer',
//       paras: [
//         'The website and its content are provided “as is” and “as available”. To the fullest extent permitted by law, we do not promise that the website will always be available, uninterrupted, secure or free of errors or viruses.',
//       ],
//     },
//     {
//       id: 'liability',
//       title: 'Limitation of Liability',
//       paras: [
//         'To the fullest extent permitted by law, the Barani Group, its directors, employees and representatives are not liable for any indirect, incidental or consequential loss, or any loss of profit, data or business, arising from your use of, or inability to use, this website or from relying on its content. Nothing in these terms limits any liability that cannot be limited under applicable law. Liability for services is governed only by the written agreement for those services.',
//       ],
//     },
//     {
//       id: 'changes',
//       title: 'Changes to the Website and These Terms',
//       paras: [
//         'We may change, suspend or remove any part of the website, and update these terms, at any time. Updated terms apply from the date they are published on this page, so please review them from time to time. Continuing to use the website after a change means you accept the updated terms.',
//       ],
//     },
//     {
//       id: 'law',
//       title: 'Governing Law and Jurisdiction',
//       paras: [
//         'These terms are governed by the laws of India. Any dispute arising from them or from your use of this website is subject to the exclusive jurisdiction of the courts at Thoothukudi, Tamil Nadu.',
//       ],
//     },
//     {
//       id: 'contact',
//       title: 'Contact Us',
//       paras: ['For any question about these terms, please contact:', 'Barani Infratech & Construction (Barani Group of Companies)'],
//       bullets: contactBlock,
//     },
//   ],
// };


// Text for the Privacy Policy and Terms & Conditions pages. Edit the wording here only
// (page layout lives in components/legal/LegalPage.jsx).
// SEO title / description for these pages are in data/seo.js ('/privacy', '/terms').
//
// Content is written from the client documents (Dear Team, Management & Leadership, Business Divisions content,
// B Square brochure). The client asked for standard wording that they will review and approve before publication.
//
// Section format:  { id, title, paras: [...], bullets: [...], after: [...] }
//   paras   = paragraphs shown first, bullets = list shown next, after = paragraphs shown after the list.
// Inside any text, {{label|/path}} makes an internal link and {{label|mailto:a@b.com}} / {{label|tel:+91...}} an external one.
import { CONTACT } from './contact.js';

const EMAIL = CONTACT.email;
const HR_EMAIL = 'hr@baraniinfratech.com';
const PHONE_2 = '+91 4632 246290';
const BRANCH = '#48, Priya Complex, Kambar Street, Old Pallavaram, Chennai – 600 117, Tamil Nadu.';
const REGISTERED = CONTACT.address.join(' ');

const contactBlock = [
  `Registered office: ${REGISTERED}`,
  `Branch office: ${BRANCH}`,
  `Phone: {{${CONTACT.phone}|${CONTACT.phoneHref}}} | {{${PHONE_2}|tel:+914632246290}}`,
  `Email: {{${EMAIL}|mailto:${EMAIL}}}`,
];

export const LEGAL_UPDATED = 'December 2026';
// Same date in machine-readable form (used for <time> and structured data). Change both together.
export const LEGAL_UPDATED_ISO = '2026-12-14';

export const PRIVACY = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  intro:
    'How Barani Infratech & Construction (BIC) and the Barani Group of Companies, including B Square Renewable Energy, collect, use and protect the information you share with us through this website, enquiry forms, career applications, phone, email and WhatsApp.',
  sections: [
    {
      id: 'who-we-are',
      title: 'Who We Are',
      paras: [
        'This website is operated by Barani Infratech & Construction (BIC) as the parent brand of the Barani Group of Companies. The group includes B Square Renewable Energy Private Limited, Ecotwist Renewable Energy Private Limited and Barani Security Services (BSS).',
        'In this policy, “Barani Group”, “we”, “us” and “our” mean these companies. Which company handles your information depends on the service you ask about (for example land and project development, Solar EPC, Wind EPC, rooftop solar, transmission and civil works, operations and maintenance, or security services).',
      ],
    },
    {
      id: 'scope',
      title: 'Scope of This Policy',
      paras: [
        'This policy applies to personal information we collect through this website, enquiry forms, career applications and our direct communications with visitors, clients, landowners, suppliers and business partners. By using the website or sending us your information, you accept the practices described here.',
      ],
    },
    {
      id: 'information-we-collect',
      title: 'Information We Collect',
      paras: ['We collect only what we need to answer you and run our business. Depending on how you deal with us, this may include:'],
      bullets: [
        'Enquiry form details: your full name, email address, phone number, company, area of interest, project location, enquiry type and the message you write.',
        'Direct communications: the details you share when you call us, email us, message us on WhatsApp or contact us through our social media pages.',
        'Career applications: your name, contact details, qualifications, work experience and CV when you apply by email or ask about training and internships.',
        'Project and business information: details about your land, site, electricity needs or project that you choose to share so that we can assess and respond to your requirement.',
        'Basic technical information: browser type, device type, pages visited and IP address, as normally recorded by web servers and hosting services when you visit a website.',
      ],
      after: ['Please do not send us sensitive documents (such as identity or bank documents) through the enquiry form. If we need such documents for a land or project matter, we will ask for them separately.'],
    },
    {
      id: 'how-we-use',
      title: 'How We Use Your Information',
      paras: ['We use your information to:'],
      bullets: [
        'Reply to your enquiries and prepare proposals or quotations for our business divisions.',
        'Plan and carry out the services you request, and manage our relationship with you.',
        'Process and assess job, training and internship applications.',
        'Keep our records and meet legal, tax, regulatory and contractual obligations.',
        'Improve this website, its content and our services.',
        'Protect the website and our business against misuse and fraud.',
      ],
      after: ['We do not use your information to make automated decisions about you, and we do not sell your personal information.'],
    },
    {
      id: 'consent',
      title: 'Consent and Legal Basis',
      paras: [
        'We process your personal information with your consent, which you give when you submit a form, apply for a job or contact us, and where otherwise permitted by applicable Indian law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. You may withdraw your consent at any time by contacting us (see “Your Rights and Choices” below). Withdrawing consent does not affect processing that was done before you withdrew it.',
      ],
    },
    {
      id: 'sharing',
      title: 'Who We Share Information With',
      paras: ['We share personal information only where it is needed and only with:'],
      bullets: [
        'Group companies: the companies of the Barani Group named above, so that your enquiry reaches the team responsible for the service you asked about.',
        'Service providers: website hosting, email, communication and IT service providers who support our operations and are expected to keep your information confidential.',
        'Clients, OEMs and project partners: only where a project you are involved in requires it and you have agreed to it.',
        'Professional advisers and authorities: legal, financial and audit advisers, and government or regulatory bodies where the law requires it.',
        'A successor business: in the event of a merger, restructuring or transfer of a business division, subject to this policy continuing to protect your information.',
      ],
    },
    {
      id: 'clients-projects',
      title: 'Client Names, Logos, Testimonials and Project Details',
      paras: [
        'We display client names, logos, testimonials and selected project information on this website only with the permission of the client concerned, and subject to client confidentiality. If you are a client or partner and want an entry changed or removed, write to us at {{' + EMAIL + '|mailto:' + EMAIL + '}} and we will act on it promptly.',
      ],
    },
    {
      id: 'third-party',
      title: 'Third-Party Services and Links',
      paras: [
        'This website may link to or embed services run by others, such as Google Maps (to show our Kayathar and Chennai offices), WhatsApp, LinkedIn, Facebook, Instagram and X (Twitter). When you use them, the provider may collect information under its own privacy policy. We do not control these services and are not responsible for their practices, so please read their policies.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and Similar Technologies',
      paras: [
        'This website uses only the technologies needed to load and display its pages properly. It does not use cookies for advertising or for tracking you across other websites. If we add website analytics or similar tools in future, we will update this policy to say so. You can control or delete cookies at any time through your browser settings.',
      ],
    },
    {
      id: 'retention',
      title: 'How Long We Keep Information',
      paras: [
        'We keep personal information only for as long as it is needed for the purpose it was collected for, to keep business and legal records, and to meet legal obligations. Enquiry details are kept while the enquiry or project is active and for a reasonable period afterwards. Career applications may be kept for future openings unless you ask us to delete them. When information is no longer needed, we delete it or make it anonymous.',
      ],
    },
    {
      id: 'security',
      title: 'How We Protect Information',
      paras: [
        'We use reasonable technical and organisational measures to protect your information against unauthorised access, loss, misuse or alteration, and we limit access to the people who need it. No method of transmission over the internet or of electronic storage is completely secure, so we cannot guarantee absolute security.',
      ],
    },
    {
      id: 'rights',
      title: 'Your Rights and Choices',
      paras: ['Subject to applicable law, you may ask us to:'],
      bullets: [
        'Tell you what personal information of yours we hold and how we use it.',
        'Correct information that is wrong or out of date.',
        'Delete your information, where we are not required to keep it.',
        'Stop contacting you, or withdraw a consent you gave earlier.',
        'Address a concern or complaint about how your information is handled.',
      ],
      after: ['To make a request, email {{' + EMAIL + '|mailto:' + EMAIL + '}}. For career applications you can also write to {{' + HR_EMAIL + '|mailto:' + HR_EMAIL + '}}. We may need to confirm who you are before acting on a request.'],
    },
    {
      id: 'children',
      title: 'Children',
      paras: [
        'This website and our services are meant for businesses, landowners, institutions and adults. We do not knowingly collect personal information from children under 18. If you believe a child has sent us information, please contact us and we will delete it.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to This Policy',
      paras: [
        'We may update this policy from time to time to reflect changes in our business, the website or the law. The updated version will be published on this page with a new “Last updated” date. Please check it now and then.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact Us',
      paras: ['If you have a question about this policy or how we handle your information, please contact:', 'Barani Infratech & Construction (Barani Group of Companies)'],
      bullets: contactBlock,
    },
  ],
};

export const TERMS = {
  eyebrow: 'Legal',
  title: 'Terms & Conditions',
  intro:
    'The terms that apply when you use the Barani Group website, send an enquiry about our solar, wind, hybrid, transmission, O&M or security services, or apply for a career opportunity with Barani Infratech & Construction (BIC).',
  sections: [
    {
      id: 'acceptance',
      title: 'Acceptance of These Terms',
      paras: [
        'By visiting or using this website you agree to these Terms & Conditions and to our {{Privacy Policy|/privacy}}. If you do not agree, please do not use the website.',
      ],
    },
    {
      id: 'about',
      title: 'About the Barani Group',
      paras: [
        'This website is operated by Barani Infratech & Construction (BIC) as the parent brand of the Barani Group of Companies, which also includes B Square Renewable Energy Private Limited, Ecotwist Renewable Energy Private Limited and Barani Security Services (BSS). The website presents the group’s eight business divisions:',
      ],
      bullets: [
        'Land & Project Development',
        'Solar EPC',
        'Wind EPC',
        'Hybrid Renewable Energy Solutions',
        'Industrial & Residential Rooftop Solar',
        'Transmission & Civil Works',
        'Operations & Maintenance (O&M)',
        'Security Services',
      ],
      after: ['Each service is delivered by the group company responsible for that division. The company that will serve you is confirmed in the proposal, quotation or agreement we issue to you.'],
    },
    {
      id: 'use',
      title: 'Use of the Website',
      paras: ['You may use this website for lawful purposes only, to learn about the Barani Group and to contact us. You agree not to:'],
      bullets: [
        'Use the website in a way that breaks any applicable law or regulation.',
        'Send false, misleading or offensive information through the enquiry form or any other channel.',
        'Try to gain unauthorised access to the website, its servers or any connected system.',
        'Introduce viruses, malicious code or anything that could harm or overload the website.',
        'Copy, scrape or collect content or contact details from the website in bulk without our written permission.',
      ],
    },
    {
      id: 'information',
      title: 'Information on This Website',
      paras: [
        'The content of this website, including descriptions of services, project names, capacities, locations, years, client names and company figures, is provided for general information. We work to keep it accurate and up to date, but it may change, and project details and figures may be corrected or revised after verification against our project records. Nothing on this website is an offer, a quotation, a guarantee of performance or professional advice.',
      ],
    },
    {
      id: 'services',
      title: 'Services and Enquiries',
      paras: [
        'Sending an enquiry through this website, by phone, by email or on WhatsApp does not create a contract. Any service from the Barani Group is provided only under a separate written proposal, agreement or work order accepted by the relevant group company. The scope of work, prices, timelines, payment terms, warranties and responsibilities are those stated in that document, which takes priority over this website.',
        'Land and project development, approvals and clearances depend on landowners, government departments and other third parties. We coordinate and facilitate these activities, but we cannot guarantee their outcome or timing.',
      ],
    },
    {
      id: 'communications',
      title: 'Your Enquiries and Communications',
      paras: [
        'When you contact us, you agree to give accurate and complete information, and you agree that we may contact you by phone, email or WhatsApp about your enquiry. We handle the information you send in line with our {{Privacy Policy|/privacy}}.',
      ],
    },
    {
      id: 'careers',
      title: 'Careers',
      paras: [
        'Job openings, training and internship details published on this website may change or be withdrawn at any time. Sending a CV or application does not guarantee an interview, a job or an internship, and does not create an employment relationship. Applications are sent to {{' + HR_EMAIL + '|mailto:' + HR_EMAIL + '}}.',
      ],
    },
    {
      id: 'ip',
      title: 'Intellectual Property',
      paras: [
        'The text, design, graphics, logos, photographs, videos and other material on this website belong to the Barani Group or are used under licence, and are protected by copyright, trademark and other laws. You may view the website and print or download pages for your own business reference. You may not copy, modify, republish, sell or use any of it for another purpose without our prior written permission.',
        'Client and partner names, logos and trademarks shown on this website belong to their owners and are displayed with their permission. Showing them does not mean the owner endorses us beyond the project or relationship described.',
      ],
    },
    {
      id: 'third-party',
      title: 'Third-Party Links and Services',
      paras: [
        'The website may link to or use third-party services such as Google Maps, WhatsApp and social media platforms. These are provided for your convenience. We do not control them and are not responsible for their content, availability or privacy practices, and your use of them is under their own terms.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      paras: [
        'The website and its content are provided “as is” and “as available”. To the fullest extent permitted by law, we do not promise that the website will always be available, uninterrupted, secure or free of errors or viruses.',
      ],
    },
    {
      id: 'liability',
      title: 'Limitation of Liability',
      paras: [
        'To the fullest extent permitted by law, the Barani Group, its directors, employees and representatives are not liable for any indirect, incidental or consequential loss, or any loss of profit, data or business, arising from your use of, or inability to use, this website or from relying on its content. Nothing in these terms limits any liability that cannot be limited under applicable law. Liability for services is governed only by the written agreement for those services.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to the Website and These Terms',
      paras: [
        'We may change, suspend or remove any part of the website, and update these terms, at any time. Updated terms apply from the date they are published on this page, so please review them from time to time. Continuing to use the website after a change means you accept the updated terms.',
      ],
    },
    {
      id: 'law',
      title: 'Governing Law and Jurisdiction',
      paras: [
        'These terms are governed by the laws of India. Any dispute arising from them or from your use of this website is subject to the exclusive jurisdiction of the courts at Thoothukudi, Tamil Nadu.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact Us',
      paras: ['For any question about these terms, please contact:', 'Barani Infratech & Construction (Barani Group of Companies)'],
      bullets: contactBlock,
    },
  ],
};
// Content for the Business pages (one entry per slug from data/businessServices.js).
// Only "land" is built so far; the other 7 pages still show the TODO until their design is shared.
// Edit wording here only. Layout lives in components/business/.
//
// Each service block has:
//   title, alt, items      the heading, the picture description and the bullet list
//                          (put \n inside a title or an item to force the UI's line break on tablet/desktop)
//   photoRight (optional)  true = photo on the right and text on the left (default: photo on the left)
//   gap (optional)         space between the photo and the text, in UI pixels (default 22)
//   textTop (optional)     space above the heading, in UI pixels (default 7.3; the UI varies a little per block)

export const BUSINESS_PAGES = {
  land: {
    hero: {
      title: 'Land & Project Development',
      // The UI breaks the paragraph into these exact lines (one string per line).
      lines: [
        'Strategic land acquisition, development and',
        'infrastructure planning for large-scale',
      ],
      alt: 'Engineers surveying land, an aerial view of a solar plant under construction, and a survey team beside a transmission tower',
    },
    service: {
      eyebrow: 'Our Service',
      intro: 'Identifying, acquiring and preparing land for renewable energy and infrastructure projects',
      blocks: [
        {
          title: 'Land & Project Development',
          alt: 'A surveyor in a helmet and safety vest using a total station in an open field',
          items: [
            'Identification of suitable land parcels.',
            'Preliminary land feasibility assessment.',
            'Land extent verification.',
            'Survey number identification.',
            'Field inspection and boundary verification.',
            'Landowner identification.',
            'Site mapping and documentation',
          ],
        },
        {
          // the UI has a stray ". " before this heading; remove it here if it is a typo
          title: '. Land Aggregation & Procurement',
          photoRight: true,
          alt: 'Aerial view of green farmland divided into fields and tree lines',
          items: [
            'Coordination with individual landowners.',
            'Negotiation and purchase facilitation.',
            'Large-scale land aggregation.',
            'Land purchase agreements.',
            'Advance payment coordination.',
            'Landowner documentation collection.',
            'Consolidation of multiple land parcels.',
          ],
        },
        {
          title: 'Legal & Documentation Support',
          gap: 8.5,
          alt: 'Rolled blueprints, a pen and golden scales of justice on a desk',
          items: [
            'Collection of title documents.',
            'Parent document verification coordination.',
            'Patta and Chitta documentation.',
            'Encumbrance Certificate (EC) coordination.',
            'Survey and subdivision documentation.',
            'Legal due diligence coordination.',
            'Sale deed preparation and registration facilitation.',
          ],
        },
        {
          title: 'Statutory & Liaison Services',
          photoRight: true,
          textTop: 9.3,
          alt: 'A government building with columns and the Indian flag flying above it',
          items: [
            'Registration department coordination.',
            'Revenue department coordination.',
            'Government office liaison.',
            'Patta transfer coordination.',
            'Land conversion and approval coordination,\nwherever applicable.',
            'Documentation and statutory follow-up.',
          ],
        },
        {
          title: 'Renewable Energy Project\nDevelopment',
          gap: 10.4,
          textTop: -2.5,
          alt: 'Wind turbines above a field of solar panels under a blue sky',
          items: [
            'Solar project land identification.',
            'Wind project land facilitation.',
            'Hybrid project land aggregation.',
            'Project site development coordination.',
            'Access road facilitation.',
            'Transmission corridor and right-of-way coordination.',
            'Project infrastructure planning support.',
          ],
        },
      ],
    },
  },
};
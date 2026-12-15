// Content for the Business pages (one entry per slug from data/businessServices.js).
// "land", "wind", "solar-epc", "transmission", "om" and "hybrid" are built so far; the other pages still show the TODO until their design is shared.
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

  wind: {
    hero: {
      titleLines: ['Wind EPC – Wind Energy', 'Infrastructure & Project Execution'],
      lines: [
        'Comprehensive wind energy infrastructure',
        'development, engineering and project execution.',
      ],
      alt: 'Wind turbines at sunset, workers building a turbine foundation, and a wind farm with a substation',
    },
    service: {
      eyebrow: 'Our Service',
      intro: 'Supporting wind energy projects with coordinated engineering and infrastructure development.',
      blocks: [
        {
          title: 'Wind Project Development',
          textTop: 16,
          alt: 'Two engineers in safety vests looking at wind turbines on green hills',
          items: [
            'Land identification and aggregation.',
            'Landowner coordination and documentation.',
            'Land procurement and registration facilitation.',
            'Site feasibility and preliminary assessment.',
            'Project liaison and statutory coordination.',
            'Infrastructure development planning.',
          ],
        },
        {
          title: 'Civil & Infrastructure Works',
          photoRight: true,
          alt: 'Two engineers overlooking a construction site with a tower crane, excavator and truck',
          items: [
            'Wind turbine foundation-related civil works.',
            'Excavation and foundation construction.',
            'Reinforcement and concreting.',
            'Internal access roads.',
            'Crane platform development.',
            'Drainage and associated infrastructure.',
            'Equipment foundation works.',
          ],
        },
        {
          title: 'Electrical Infrastructure',
          alt: 'An engineer with a tablet inspecting transformers at an electrical substation',
          items: [
            'HT electrical infrastructure.',
            'Wind farm internal electrical networks.',
            'Cable laying and termination.',
            'Electrical equipment installation.',
            'Substation and switchyard works.',
            'Power evacuation infrastructure.',
            'Transmission line development.',
          ],
        },
        {
          title: 'Supporting Services',
          photoRight: true,
          alt: 'Engineers reviewing a tablet at a renewable energy site beside a service van and a wind turbine',
          items: [
            'Manpower deployment.',
            'Site security arrangements.',
            'Equipment and material coordination.',
            'Project supervision.',
            'Testing and commissioning support.',
            'Maintenance and operational support.',
          ],
        },
      ],
    },
  },

  'solar-epc': {
    hero: {
      titleLines: ['Solar EPC – Engineering,', 'Procurement & Construction'],
      lines: [
        'Complete Solar Solutions Designed for Every Project',
        'Need.',
        'From Engineering and Procurement to Seamless',
        'Project Execution.',
      ],
      alt: 'Aerial view of a large solar farm, workers installing solar panels, and a solar plant with its substation',
    },
    service: {
      eyebrow: 'Our Service',
      intro: 'Delivering end-to-end solar solutions through engineering, procurement and construction.',
      blocks: [
        {
          title: 'Project Planning & Engineering',
          gap: 9,
          textTop: 0,
          alt: 'Three engineers reviewing a tablet and drawings beside a laptop at a solar site',
          items: [
            'Technical feasibility studies and project assessment.',
            'Solar plant layout planning and engineering design.',
            'DC and AC system design.',
            'Module configuration and string design.',
            'Inverter selection and sizing.',
            'Electrical single-line diagrams (SLD).',
            'Detailed engineering and technical documentation.',
            'Project scheduling and execution planning.',
          ],
        },
        {
          title: 'Procurement & Supply',
          photoRight: true,
          textTop: -1,
          alt: 'Two engineers checking tablets while workers unload solar equipment from a truck',
          items: [
            'Solar PV modules.',
            'String and central inverters.',
            'Module Mounting Structures (MMS).',
            'DC and AC cables.',
            'Transformers and electrical equipment.',
            'HT and LT panels.',
            'Protection systems and electrical accessories.',
            'Earthing and lightning protection materials.',
          ],
        },
        {
          title: 'Civil & Structural Works',
          alt: 'Workers tying reinforcement steel while an engineer checks drawings at a construction site',
          items: [
            'Site development and land grading.',
            'Solar module foundation and pile installation.',
            'MMS structure erection.',
            'Inverter and transformer foundations.',
            'Main Control Room (MCR) building construction.',
            'Internal roads and drainage.',
            'Compound walls and fencing.',
          ],
        },
        {
          title: 'Electrical Installation',
          photoRight: true,
          textTop: 0,
          alt: 'Two engineers working on an electrical control panel beside solar panels',
          items: [
            'Solar module installation.',
            'DC cable laying and termination.',
            'Inverter installation.',
            'AC electrical infrastructure.',
            'Transformer installation.',
            'HT and LT cable installation.',
            'Earthing and lightning protection.',
            'Electrical testing and commissioning',
          ],
        },
        {
          title: 'Power Evacuation Infrastructure',
          gap: 9,
          textTop: 20,
          alt: 'Transmission towers and a substation beside a solar plant at sunset',
          items: [
            '33kV transmission line infrastructure.',
            'Pooling substation development.',
            'Transformer and switchyard installation.',
            'Grid connectivity infrastructure.',
            'Transmission line erection and stringing.',
          ],
        },
      ],
    },
  },

  transmission: {
    hero: {
      titleLines: ['Transmission & Civil', 'Works'],
      lines: [
        'Reliable transmission and civil infrastructure',
        'solutions for seamless energy delivery.',
      ],
      alt: 'Workers on a transmission tower, a substation, and a building under construction',
    },
    works: {
      eyebrow: 'Transmission',
      title: 'Powering Progress Through Transmission Infrastructure',
      cards: [
        {
          icon: 'sun',
          title: '33kV Single Circuit Overhead (SCOH) Lines',
          text: 'Complete transmission line installation, including route surveys, foundation works, pole erection, conductor stringing, hardware installation, earthing, testing, and commissioning.',
        },
        {
          icon: 'tray',
          title: '33kV Double Circuit Overhead (DCOH) Lines',
          text: 'Complete double-circuit transmission line works, including surveys, foundations, structure erection, conductor installation, earthing, and commissioning.',
        },
        {
          icon: 'leaf',
          title: '110kV & 230kV Transmission Infrastructure',
          text: 'Complete transmission infrastructure development, including tower foundations and erection, conductor stringing, insulator installation, power evacuation, earthing, testing, and commissioning.',
        },
      ],
      substation: {
        eyebrow: 'Substation & Switchyard Works',
        title: 'Reliable substation and switchyard solutions for efficient power distribution.',
        steps: [
          { icon: 'building', label: 'Site Development &\nFoundations' },
          { icon: 'bolt', label: 'Transformer Installation' },
          { icon: 'factory', label: 'Switchyard & Equipment\nInstallation' },
          { icon: 'plug', label: 'Electrical & Cabling\nWorks' },
          { icon: 'clipboard', label: 'Earthing, Testing &\nCommissioning' },
        ],
      },
    },
    construction: {
      eyebrow: 'Construction',
      // the UI repeats the Transmission heading here; change it if it is a copy-paste in the design
      title: 'Powering Progress Through Transmission Infrastructure',
      rows: [
        {
          title: 'Civil Construction Works',
          photoRight: true,
          alt: 'Workers fixing reinforcement steel beside an excavator and drainage pipes at a substation site',
          text: 'Complete civil infrastructure development, including site preparation, land grading, excavation, RCC foundations, equipment and transformer foundations, structural concrete works, industrial building construction, substation infrastructure, drainage, and water management.',
        },
        {
          title: 'Main Control Room (MCR) Building',
          alt: 'Main Control Room building at a substation with a yellow sign and glass doors',
          text: 'Complete building construction works, including architectural and structural planning, foundation and RCC works, brickwork, plastering, roofing, flooring, doors and windows installation, electrical and lighting arrangements, cable trenches, finishing, and final handover.',
        },
        {
          title: 'Other Electrical Works',
          photoRight: true,
          alt: 'Workers on a transmission tower with a crane, a substation and a building under construction',
          text: 'Complete electrical infrastructure works, including HT and LT cable laying, cable termination and jointing, electrical equipment and panel installation, transformer installation, earthing and lightning protection, internal electrical systems, inspection, and testing.',
        },
      ],
    },
    roads: {
      title: 'Internal Roads & Compound Wall',
      cards: [
        {
          title: 'Internal Roads',
          alt: 'A wide internal road beside solar panels with street lights',
          items: [
            'Site clearing and preparation.',
            'Earthwork and leveling.',
            'Subgrade preparation.',
            'Granular sub-base and base course.',
            'Concrete and other road construction works.',
            'Drainage arrangements.',
          ],
        },
        {
          title: 'Compound Wall',
          alt: 'A concrete compound wall with barbed-wire fencing and plants',
          items: [
            'Boundary marking and alignment.',
            'Foundation excavation.',
            'RCC and precast compound walls.',
            'Masonry compound walls.',
            'Security fencing.',
            'Gate installation',
          ],
        },
      ],
    },
  },

  om: {
    hero: {
      titleLines: ['Operations & Maintenance', '(O&M)'],
      lines: [
        'Ensuring optimal performance, reliability, and long-term',
        'system efficiency.',
      ],
      alt: 'Technicians inspecting a solar plant, workers checking solar panels, and an engineer at an electrical panel',
    },
    service: {
      eyebrow: 'Our Service',
      intro: 'Providing ongoing maintenance and operational support for renewable energy facilities.',
      blocks: [
        {
          title: 'Plant Operations',
          gap: 9,
          textTop: 15.5,
          alt: 'An engineer in a safety vest monitoring a solar plant on computer screens',
          items: [
            'Daily plant monitoring.',
            'Plant performance monitoring.',
            'Generation data monitoring.',
            'Operational reporting.',
            'Plant inspection and supervision.',
            'Coordination with project management teams.',
          ],
        },
        {
          title: 'Preventive Maintenance',
          photoRight: true,
          textTop: 14.5,
          alt: 'An engineer with a tablet checking an electrical panel beside solar panels and wind turbines',
          items: [
            'Periodic equipment inspections.',
            'Inverter inspection and maintenance.',
            'Transformer inspection.',
            'HT and LT equipment inspection.',
            'Electrical panel maintenance.',
            'Earthing system inspection.',
          ],
        },
        {
          title: 'Corrective Maintenance',
          gap: 9,
          textTop: 15.5,
          alt: 'A worker in a safety vest cleaning solar panels with a brush',
          items: [
            'Fault identification.',
            'Electrical troubleshooting.',
            'Equipment fault reporting.',
            'Breakdown maintenance coordination.',
            'Inverter and electrical system fault rectification.',
            'Maintenance documentation.',
          ],
        },
        {
          title: 'Solar Module Cleaning',
          photoRight: true,
          textTop: 14,
          alt: 'Two engineers in safety vests checking an electrical panel with a tablet and a multimeter',
          items: [
            'Manual and mechanized module cleaning.',
            'Water-based module cleaning.',
            'Scheduled cleaning activities.',
            'Cleaning equipment deployment.',
            'Module condition inspection.',
            'Cleaning activity reports.',
          ],
        },
        {
          title: 'Technical Manpower Deployment',
          gap: 9,
          textTop: -2,
          alt: 'A team of engineers with tablets beside solar panels and an electrical cabinet',
          items: [
            'Plant In-charge.',
            'Plant Engineers.',
            'Electrical Engineers.',
            'Technicians.',
            'HSSE Officers.',
            'Supervisors.',
            'Skilled and semi-skilled manpower.',
            'General helpers.',
          ],
        },
        {
          title: 'HSSE & Safety Management',
          photoRight: true,
          textTop: 7,
          alt: 'A safety team in helmets and vests standing in front of safety signs at a solar site',
          items: [
            'Site safety monitoring.',
            'Personal Protective Equipment (PPE) compliance.',
            'Electrical safety practices.',
            'Work permit coordination.',
            'Toolbox talks.',
            'Emergency preparedness.',
            'Safety inspections and reporting.',
          ],
        },
      ],
    },
  },

  hybrid: {
    hero: {
      titleLines: ['Hybrid Renewable Energy', 'Solutions'],
      lines: [
        'Integrated solar and wind energy solutions for efficient',
        'and sustainable power generation.',
      ],
      alt: 'Wind turbines at sunset, workers building a turbine foundation, and a wind farm with a substation',
    },
    service: {
      eyebrow: 'Our Service',
      intro: 'Combining solar and wind capabilities to support integrated renewable energy projects.',
      blocks: [
        {
          title: 'Hybrid Project Development',
          gap: 9,
          textTop: 16,
          alt: 'Wind turbines and solar panels on green hills at sunset beside a hybrid energy project substation',
          items: [
            'Identification of suitable project locations.',
            'Land identification and aggregation.',
            'Preliminary project feasibility assessment.',
            'Solar and wind resource assessment coordination.',
            'Project planning and development support.',
            'Regulatory and liaison coordination.',
          ],
        },
        {
          title: 'Solar-Wind Integration',
          photoRight: true,
          textTop: 16,
          alt: 'Solar panels in the foreground with wind turbines and battery storage units on green hills at sunset',
          items: [
            'Solar PV system integration.',
            'Wind energy system integration.',
            'Hybrid plant layout and infrastructure planning.',
            'Electrical system coordination.',
            'Generation integration planning.',
            'Grid connectivity infrastructure.',
          ],
        },
        {
          title: 'Battery Energy Storage\nSystems (BESS)',
          gap: 9,
          alt: 'An engineer with a tablet beside a battery energy storage container at a solar and wind site at sunset',
          items: [
            'Battery storage project development support.',
            'BESS infrastructure planning.',
            'Battery installation coordination.',
            'Power conversion system integration.',
            'Electrical infrastructure and grid integration.',
            'Energy storage system commissioning support.',
          ],
        },
        {
          title: 'Electrical & Transmission\nInfrastructure',
          photoRight: true,
          alt: 'A substation transformer and a transmission tower against a sunset sky',
          items: [
            'Pooling substation development.',
            'Transformer and switchyard installation.',
            'HT and LT electrical infrastructure.',
            'Transmission line development.',
            'Power evacuation systems.',
            'Grid interconnection facilities.',
          ],
        },
        {
          title: 'EPC & Project Execution',
          textTop: 16,
          alt: 'Two engineers reviewing plans at a solar construction site with a crane and wind turbines behind them',
          items: [
            'Engineering and technical coordination.',
            'Procurement coordination.',
            'Civil and electrical infrastructure.',
            'Installation and construction management.',
            'Testing and commissioning coordination.',
            'Operations and maintenance support.',
          ],
        },
      ],
    },
  },
};
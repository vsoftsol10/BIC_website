// Text, logos and marquee settings for the "Our Client" section on the home page.
// Edit the wording, the logo list or the row settings here only.
import cleantechSolar from '../assets/images/clients/cleantech-solar.png';
import grtJewellers from '../assets/images/clients/grt-jewellers.png';
import pioneerWincon from '../assets/images/clients/pioneer-wincon.png';
import raysPowerInfra from '../assets/images/clients/rays-power-infra.png';
import nlcIndiaLimited from '../assets/images/clients/nlc-india-limited.png';
import dailee from '../assets/images/clients/dailee.png';
import fourthPartnerEnergy from '../assets/images/clients/fourth-partner-energy.png';
import suzlon from '../assets/images/clients/suzlon.png';
import aceRenewtech from '../assets/images/clients/ace-renewtech.png';
import triosolar from '../assets/images/clients/triosolar.png';
import jaksonGreen from '../assets/images/clients/jakson-green.png';
import regenPowertech from '../assets/images/clients/regen-powertech.png';
import mytrah from '../assets/images/clients/mytrah.png';
import powerwind from '../assets/images/clients/powerwind.png';
import lanco from '../assets/images/clients/lanco.png';

export const CLIENTS_SECTION = {
  title: 'Our Client',
  subtitle: 'Trusted By Valued Partners Who Believe In Our Commitment To Quality, Reliability And Excellence.',
  // read by screen readers for the moving logo area
  regionLabel: 'Our clients',
};

// One entry per client. `width` / `height` are the logo file's real size (stops layout shift while it loads).
// `bg` is only for logos that need a coloured card (the NLC logo is white on blue).
export const CLIENTS = [
  { name: 'Cleantech Solar', logo: cleantechSolar, width: 394, height: 127 },
  { name: 'GRT Jewellers', logo: grtJewellers, width: 324, height: 172 },
  { name: 'Pioneer Wincon', logo: pioneerWincon, width: 260, height: 168 },
  { name: 'Rays Power Infra', logo: raysPowerInfra, width: 379, height: 161 },
  { name: 'NLC India Limited', logo: nlcIndiaLimited, width: 383, height: 142, bg: '#1b478a' },
  { name: 'Dailee', logo: dailee, width: 394, height: 168 },
  { name: 'Fourth Partner Energy', logo: fourthPartnerEnergy, width: 301, height: 169 },
  { name: 'Suzlon', logo: suzlon, width: 388, height: 92 },
  { name: 'ACE Renewtech', logo: aceRenewtech, width: 393, height: 159 },
  { name: 'Triosolar', logo: triosolar, width: 385, height: 117 },
  { name: 'Jakson Green', logo: jaksonGreen, width: 349, height: 127 },
  { name: 'ReGen Powertech', logo: regenPowertech, width: 391, height: 116 },
  { name: 'Mytrah', logo: mytrah, width: 263, height: 165 },
  { name: 'PowerWind', logo: powerwind, width: 383, height: 67 },
  { name: 'Lanco', logo: lanco, width: 393, height: 84 },
];

// The two marquee rows, as in the prototype. `clients` are positions in CLIENTS above.
// speed = design px per second (different speeds give depth), dir = -1 right to left / 1 left to right,
// phase = where in the loop the row starts (0 - 1) so the two rows never line up.
export const CLIENT_ROWS = [
  { clients: [0, 1, 2, 3, 4, 5, 6, 7], speed: 52, dir: -1, phase: 0 },
  { clients: [8, 9, 10, 11, 12, 13, 14], speed: 44, dir: 1, phase: 0.37 },
];

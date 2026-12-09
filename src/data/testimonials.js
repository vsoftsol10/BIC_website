import esther from '../assets/images/testimonials/esther.webp';
import arlene from '../assets/images/testimonials/arlene.webp';
import jane from '../assets/images/testimonials/jane.webp';
import darrell1 from '../assets/images/testimonials/darrell1.webp';
import darrell2 from '../assets/images/testimonials/darrell2.webp';

// TODO: replace the placeholder text, names and photos with real client reviews before going live.
const TEXT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor pofout incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,';

export const TESTIMONIALS_SECTION = {
  intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor magna aliqua.',
};

export const TESTIMONIALS = [
  { id: 'esther', name: 'Esther', photo: esther, rating: '5.0', google: true, text: TEXT },
  { id: 'arlene', name: 'Arlene McCoy', photo: arlene, rating: '5.0', google: true, text: TEXT },
  { id: 'jane', name: 'Jane Cooper', photo: jane, rating: '5.0', google: true, text: TEXT },
  { id: 'darrell1', name: 'Darrell Steward', photo: darrell1, rating: '5.0', google: true, text: TEXT },
  { id: 'darrell2', name: 'Darrell Steward', photo: darrell2, rating: '5.0', google: true, text: TEXT },
];

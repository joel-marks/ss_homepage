/**
 * Every content image on the site, with the alt text written under CLAUDE.md
 * D3. The live site has `alt=""` throughout (ISSUES.md #13). Every string is
 * listed in docs/alt-text-review.md for the client to sign off.
 *
 * Filenames are the originals from wp-content/uploads (CLAUDE.md rule 5).
 */
import bubbles from '../assets/images/logo-sp-bubbles.png';
import asltip from '../assets/images/logos-asltip.png';
import hcpc from '../assets/images/logos-hcpc.png';
import rcslt from '../assets/images/logos-r-coll.png';
import inPractice from '../assets/images/susannah-in-practice.webp';
import tabletWork from '../assets/images/susannah-tablet-work.webp';
import wallBackground from '../assets/images/susannah-wall-background.jpeg';

export const images = {
  inPractice: {
    src: inPractice,
    alt: 'Susannah Stobart, smiling, sitting at a table and working with a client using picture cards.',
  },
  portrait: {
    src: wallBackground,
    alt: 'Susannah Stobart, smiling, wearing a floral blouse, in front of a pale brick wall.',
  },
  tabletWork: {
    src: tabletWork,
    alt: 'Susannah Stobart using a speech and language therapy app on a tablet, with pictures and letter tiles on the screen.',
  },
  asltip: {
    src: asltip,
    alt: 'ASLTIP, Association of Speech and Language Therapists in Independent Practice',
  },
  rcslt: { src: rcslt, alt: 'Royal College of Speech & Language Therapists' },
  hcpc: { src: hcpc, alt: 'HCPC, Health & Care Professions Council' },

  /* Decorative: the logo's speech bubbles, beside text that says it all. */
  bubbles: { src: bubbles, alt: '' },
} as const;

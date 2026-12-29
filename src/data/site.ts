/**
 * Site-wide content: the chrome's copy, links and contact details.
 *
 * Every string here is verbatim from reference/html/ (CLAUDE.md rule 1), with
 * two sanctioned changes: the copyright line (D14, D15, D41) and the address behind
 * "Upcoming workshops" (D29).
 *
 * The footer and the nav name the same pages differently. That is how the live
 * site has them (ISSUES.md #3, #9).
 */
import type { FooterList } from '../components/chrome/SiteFooter.astro';
import type { NavItem } from '../components/chrome/PrimaryNav.astro';

/** For metadata and the logo's alt text only (CLAUDE.md D5). */
export const SITE_NAME = 'Susannah Stobart';
export const SITE_LOCALE = 'en-GB';

export const EMAIL = 'hello@susannahstobart.co.uk';

export const contactItems = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: '07897 246800', href: 'tel:07897%20246800' },
  { label: 'South Oxfordshire, OX11 9AX', href: 'https://maps.app.goo.gl/uNKirJ2qkBAXkY3V9' },
];

export const tagline = ['Speech & Language Therapy', 'Solution Focused Practice'];

/** The one nav item that stays in the bar on small screens (D36). */
export const CONTACT_PATH = '/contact/';

/** Linked only in the footer (D41). */
export const PRIVACY_PATH = '/privacy/';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Speech and Language Therapy', href: '/communication/' },
  { label: 'Solution Focused Practice', href: '/solution-focused-practice/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact and Fees', href: CONTACT_PATH },
];

/** Accessible names; not visible text. */
export const MENU_LABEL = 'Menu';
export const TOP_LABEL = 'Back to top';

export const footerNote =
  'Speech and Language Therapy sessions work best face to face. For those who wish to be seen face to face and are unable to travel themselves I am available to travel to appointments in Didcot, Wallingford, Oxford, Abingdon, Henley, Reading, Goring, Pangbourne and other towns and villages across Oxfordshire and West Berkshire.';

/** Susannah's other site. The live links go to a page that no longer exists (D29). */
export const TRAINING_URL = 'https://refindyourway.co.uk/training/';

export const footerLists: FooterList[] = [
  {
    heading: 'Explore Our Services',
    items: [
      { text: 'About', href: '/about/' },
      { text: 'Speech & Language Therapy', href: '/communication/' },
      { text: 'Solution Focused Practice', href: '/solution-focused-practice/' },
      { text: 'Pricing and Contact', href: '/contact/' },
    ],
  },
  {
    heading: 'Stay Informed',
    items: [
      { text: 'Read the blog', href: '/blog/' },
      { text: 'Upcoming workshops', href: TRAINING_URL },
    ],
  },
];

/**
 * The year is derived at build time (D14); "| carbon neutral hosting" is dropped
 * (D15). The credit's name is split out so that it can be a link (D37). The line
 * ends with the privacy page (D41).
 */
export const copyright = {
  lead: `© ${new Date().getFullYear()} S. Stobart | web services `,
  credit: { text: 'Joel Marks', href: 'https://www.linkedin.com/in/joelbmarks/' },
  privacy: { text: 'Privacy', href: PRIVACY_PATH },
};

export const READ_MORE = 'read more';
export const RELATED_POSTS = 'Related Posts';
export const CATEGORY_PATH = '/category/blog/';

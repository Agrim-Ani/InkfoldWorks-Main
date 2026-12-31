/** Names, links and brand lines used across the site. */
export const site = {
  name: 'Inkfold Works',
  url: 'https://inkfoldworks.com',
  email: 'hello@inkfoldworks.com',
  instagram: {
    handle: '@inkfoldworks',
    profile: 'https://www.instagram.com/inkfoldworks/',
    message: 'https://ig.me/m/inkfoldworks',
  },
  title: 'Inkfold Works | Custom websites and email templates',
  description:
    'Inkfold Works is a digital craft studio. We design and build custom websites for growing businesses, and hand-code email templates for online stores.',
  lines: {
    idea: 'Every great business starts with an if',
    craft: 'Crafted for web & inbox',
    steps: 'Design · Code · Deliver',
    studio: 'Digital craft studio',
  },
} as const;

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Work', href: '/#work' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Questions', href: '/#questions' },
] as const;

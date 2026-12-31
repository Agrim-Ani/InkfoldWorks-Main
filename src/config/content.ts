/**
 * EDIT TEXT HERE. The wording for Services, Process and Questions.
 * Lines marked CHECK are promises to customers that were drafted for you.
 * Confirm or change them before you launch.
 */
export const services = {
  websites: {
    title: 'Websites',
    intro: 'A custom site, designed around your business and built by hand. No page builder, no template.',
    forWho: 'Growing businesses that have outgrown a social page or an old site.',
    includes: [
      'Design made for your brand',
      'Works on phones, tablets and laptops',
      'Fast to load, easy to find in search',
      'A contact form that reaches your inbox',
      'Optional monthly care',
    ],
    cta: 'Start a website',
  },
  emails: {
    title: 'Email templates',
    intro: 'Hand-coded emails that match your store and stay easy to edit after we hand them over.',
    forWho: 'Online stores on Shopify and Klaviyo.',
    includes: [
      'Design that matches your store',
      'Clean HTML, coded by hand',
      'Editable blocks for Klaviyo', // CHECK
      'Dark mode and phone layouts',
      'Checked in Gmail, Apple Mail and Outlook', // CHECK
    ],
    cta: 'Get email templates',
  },
} as const;

/** CHECK every timeline below. They are suggestions, not promises you have made. */
export const timelines = {
  columns: ['Starter site', 'Business site', 'One email'],
  totals: ['7 to 10 days', '2 to 3 weeks', '3 to 5 days'],
  note: 'Counted from the day we have your text and photos.',
};

export const steps = [
  {
    title: 'Design',
    text: 'You tell us the “if”. We sketch it, agree on the look with you, and only then move on.',
    times: ['Days 1 to 3', 'Week 1', 'Day 1'], // CHECK
  },
  {
    title: 'Code',
    text: 'We write it by hand, so it loads fast and behaves the same on every screen and in every inbox.',
    times: ['Days 4 to 8', 'Week 2', 'Days 2 to 4'], // CHECK
  },
  {
    title: 'Deliver',
    text: 'We test it, put it live or load it into your email tool, and show you how to edit it.',
    times: ['Days 9 to 10', 'Week 3', 'Day 5'], // CHECK
  },
] as const;

export const questions = [
  {
    q: 'What if I only have an idea?',
    a: 'That is enough. Tell us what you want to create and who it is for, and we will help you work out the rest before any design starts.',
  },
  {
    q: 'How long does it take?',
    a: `A Starter website takes ${timelines.totals[0]}, a Business website ${timelines.totals[1]}, and a single email template ${timelines.totals[2]}. ${timelines.note}`,
  },
  {
    q: 'What do you need from me?',
    a: 'Your logo, your text, any photos you want to use, and two or three examples of sites or emails you like. If your text is not ready, a rough version is fine to start with.',
  },
  {
    q: 'Which email tools do you work with?',
    a: 'We create mainly for Klaviyo and Shopify Email. If you send your emails with something else, tell us which one and we will let you know if our designs fit.',
  },
  {
    q: 'Is my web address included?', // CHECK
    a: 'No. You buy the web address, and the online space your site lives in, in your own name. That way your site always belongs to you. We help you choose both and set everything up.',
  },
  {
    q: 'Do you work with clients in other countries?',
    a: 'Yes. We work by email and message, so time zones are rarely a problem. All our prices are in Indian rupees.',
  },
];

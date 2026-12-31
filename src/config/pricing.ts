/**
 * EDIT PRICES HERE. Every price, package and budget option on the site reads
 * from this file. Write amounts in rupees as plain numbers, with no commas or
 * symbols.
 *
 * The prices are yours. Lines marked CHECK are drafts of what each
 * price includes. Confirm or change them before you launch.
 */
export type Plan = {
  name: string;
  price: number;
  /** Shown after the price, for example "a month". */
  per?: string;
  /** Adds a * to the price and this line under it. */
  note?: string;
  summary: string;
  includes: string[];
};

export const websites: { plans: Plan[]; care: Plan[] } = {
  plans: [
    {
      name: 'Starter',
      price: 3000,
      note: 'Can be lower if you need less.',
      summary: 'One page that says what you do and brings in enquiries.', // CHECK
      includes: ['One page, up to six sections', 'Contact form', 'Set up for search and sharing'], // CHECK
    },
    {
      name: 'Business',
      price: 10000,
      summary: 'Several pages, for a business with more to show.', // CHECK
      includes: ['Up to six pages', 'Gallery or blog', 'Everything in Starter'], // CHECK
    },
  ],
  care: [
    {
      name: 'Care',
      price: 999,
      per: 'a month',
      summary: 'Updates, backups and small text changes.', // CHECK
      includes: [],
    },
    {
      name: 'Care Plus',
      price: 1999,
      per: 'a month',
      summary: 'Everything in Care, plus one new section each month.', // CHECK
      includes: [],
    },
  ],
};

export const emails: { plans: Plan[]; retainer: Plan } = {
  plans: [
    {
      name: 'Single',
      price: 149,
      summary: 'One template, designed and crafted for you.', // CHECK
      includes: [],
    },
    {
      name: 'Set of three',
      price: 349,
      summary: 'Three matching templates, such as welcome, sale and launch.', // CHECK
      includes: [],
    },
    {
      name: 'Set of eight',
      price: 899,
      summary: 'A full family that covers your main flows and campaigns.', // CHECK
      includes: [],
    },
  ],
  retainer: {
    name: 'Retainer',
    price: 499,
    per: 'a month',
    summary: 'Up to four new templates each month.', // CHECK
    includes: [],
  },
};

/** 10000 becomes ₹10,000. */
export function money(amount: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

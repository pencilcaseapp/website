import { APP_URL, CHECKOUT_URL } from './links';

export const FREE_DOCUMENT_LIMIT = 5;
export const FREE_FOLDER_LIMIT = 2;

export interface PlanPoint {
  label: string;
  /** Set in bold in front of the label. */
  highlight?: string;
  included: boolean;
}

export interface Plan {
  id: 'free' | 'pro';
  name: string;
  price: string;
  period: string;
  lead: string;
  points: PlanPoint[];
  cta: string;
  href: string;
  /** The Plausible event a click on the button sends. */
  event: string;
}

const SHARED_POINTS: PlanPoint[] = [
  { label: 'Hosted in the EU', included: true },
  { label: 'No tracking', included: true },
];

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: '0 €',
    period: 'for life',
    lead: `${FREE_DOCUMENT_LIMIT} documents and ${FREE_FOLDER_LIMIT} folders, `
      + 'everything else included.',
    points: [
      { highlight: String(FREE_DOCUMENT_LIMIT), label: 'docs', included: true },
      {
        highlight: String(FREE_FOLDER_LIMIT),
        label: 'folders',
        included: true,
      },
      { label: 'Access control for collaboration', included: false },
      { label: 'Share folders with others', included: false },
      ...SHARED_POINTS,
      { label: 'Support small tech', included: false },
    ],
    cta: 'Don’t buy',
    href: APP_URL,
    event: 'Don\'t buy',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '25 €',
    period: 'a year',
    lead: 'As many documents and folders as you like.',
    points: [
      { highlight: 'Unlimited', label: 'docs', included: true },
      { highlight: 'Unlimited', label: 'folders', included: true },
      { label: 'Access control for collaboration', included: true },
      { label: 'Share folders with others', included: true },
      ...SHARED_POINTS,
      { label: 'Support small tech', included: true },
    ],
    cta: 'Buy',
    href: CHECKOUT_URL,
    event: 'Buy',
  },
];

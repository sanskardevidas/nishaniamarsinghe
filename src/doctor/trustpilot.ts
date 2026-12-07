// Everything the Patient Reviews section needs from Trustpilot.

// TODO: update the label, score and count when the Trustpilot profile changes.
// They are typed in by hand, as supplied; nothing here is synced automatically.
export const TRUSTPILOT = {
  url: 'https://uk.trustpilot.com/review/nishaniamerasinghe.co.uk',
  label: 'Excellent',
  score: '4.8',
  count: 111,
};

// Paste the TrustBox <div class="trustpilot-widget" ...>...</div> from the Trustpilot business
// account here. When set, the official widget replaces the quoted reviews below.
export const TRUSTPILOT_TRUSTBOX_CODE = '';

export interface Review {
  name: string;
  date: string;
  rating: number;
  title?: string;
  text: string;
  /** Exact URL of the reviewer's Trustpilot page. Dates become links once every review has one. */
  url?: string;
}

// Word for word as supplied: keep spelling, punctuation and line breaks. Do not edit or shorten.
// Shown in this order. A review is only shown once its text is filled in.
export const TRUSTPILOT_REVIEWS: Review[] = [
  {
    name: 'Sue Daly',
    date: 'Sep 21, 2026',
    rating: 5,
    text: `A lovely doctor who puts you at ease, is easy to communicate with and genuinely caring. She has helped me come to terms with and understand my glaucoma and its ongoing treatment.`,
  },
  {
    name: 'L England',
    date: 'Oct 13, 2026',
    rating: 5,
    title: 'Absolutely perfect.',
    text: `Absolutely perfect.
Nashani is so lovely and fully explains every thing she is doing whilst examining my eyes.
I have acute glaucoma and she is an expert on this medical condition.
I have now requested that Nishani takes me on as a private patient!`,
  },
  {
    name: 'Helen',
    date: 'Sep 29, 2026',
    rating: 5,
    title: 'Professional but friendly',
    text: `Professional but friendly, reassuring advice after seeking a second opinion about my glaucoma treatment options.`,
  },
  {
    name: 'Mrs Sarah Boas',
    date: 'Sep 10, 2026',
    rating: 5,
    title: 'A really good experience',
    text: `A really good experience. A next day appointment was arranged, and the procedure was well explained and very efficiently carried out.`,
    url: 'https://uk.trustpilot.com/users/67374411b49c03fe0a520503',
  },
];

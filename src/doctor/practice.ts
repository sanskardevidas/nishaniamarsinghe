// Confirmed Amera Eyecare details, used across the site.
// Leave a value empty until it has been confirmed: the UI then shows a placeholder and keeps the
// matching button disabled. Nothing here is invented.
export const PRACTICE = {
  location: 'Southampton', // area only; no street address has been confirmed
  address: '', // street address, e.g. "1 Example Street, Town"
  postcode: '', // e.g. "AB1 2CD"
  hours: 'Mon–Fri: 9:00am – 5:00pm',
  phone: '+44 (0) 238 000 0000',
  phoneHref: 'tel:+442380000000',
  email: 'hello@themedicalpa.co.uk',
};

// TODO: Nishani to confirm wording
export const UKEGS_TITLE = 'Past President, UK & Eire Glaucoma Society (2024)';

// Services offered, matching the cards in the Services section (ids are used for anchors).
export const SERVICES = [
  { id: 'glaucoma', label: 'Glaucoma & MIGS' },
  { id: 'cataract', label: 'Cataract Surgery' },
  { id: 'general', label: 'General Ophthalmology' },
];

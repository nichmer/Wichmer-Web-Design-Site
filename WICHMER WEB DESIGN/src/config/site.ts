// Site-wide settings. Values left as `null` are treated as "not connected yet".
export const site = {
  name: 'Wichmer Web Design & Solutions',
  tagline: 'Web design for St. Louis small businesses',
  description:
    'A free custom website preview for your St. Louis-area business. I design, build, host and maintain your site for $47 a month with a $0 upfront build fee.',
  // Meta (Facebook/Instagram) Pixel ID. Leave null until you have one: nothing loads while it is null.
  // When set, the page reports PageView and a Lead event when the free-preview form is accepted.
  metaPixelId: null as string | null,
  url: null as string | null, // set to the live domain to enable canonical + absolute OG URLs
  location: 'Fenton, Missouri',
  // Public contact email shown on the privacy policy. null = a clearly marked placeholder is shown instead.
  contactEmail: 'nicholaswichmer@gmail.com' as string | null,

  // Public scheduling page for the optional "book a call" card shown after the free-preview form is sent. null hides the card.
  bookingUrl: 'https://calendly.com/nicholaswichmer' as string | null,

  // Stripe Payment Link for the "Start your website" page (/start/). Create a subscription Payment Link in Stripe
  // (Products > Payment Links) at $47 per month and paste its URL here. null = checkout is not connected yet:
  // the page then sends visitors to the free preview form instead and is hidden from search engines.
  checkoutUrl: null as string | null,

  // Client onboarding page (/onboarding/). The Google Form is the final-design questionnaire shown in step 2.
  onboardingFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfgny832FkPgnoKhJ2fY9Fko9myxKSGGPlXHUb8mz5ydjQHXw/viewform' as string | null,
  // Stripe Payment Link for the $47-a-month subscription. Paste it here and the "Agree and continue to payment" button turns on.
  // null = the button stays switched off. (In Stripe, add a 14-day free trial so the first charge lands 14 days after setup.)
  onboardingPaymentUrl: 'https://buy.stripe.com/9B628repR1Yp2fW9BQaMU05' as string | null,

  // The free-preview form. By default it is a Netlify Form (submissions appear in the Netlify dashboard under
  // Forms, and email notifications are set up there). Set tallyEmbedUrl to use a Tally embed instead.
  form: {
    tallyEmbedUrl: null as string | null,
    // e.g. 'https://tally.so/embed/XXXXXX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1'
  },
};

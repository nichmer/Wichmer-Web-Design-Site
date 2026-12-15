// Site-wide settings. Values left as `null` are treated as "not connected yet".
export const site = {
  name: 'Wichmer Web Design',
  tagline: 'Web design for St. Louis small businesses',
  description:
    'A free custom website preview for your St. Louis-area business. I design, build, host and maintain your site for $49.99 a month with a $0 upfront build fee.',
  // Meta (Facebook/Instagram) Pixel ID. Leave null until you have one: nothing loads while it is null.
  // When set, the page reports PageView and a Lead event when the free-preview form is accepted.
  metaPixelId: null as string | null,
  url: null as string | null, // set to the live domain to enable canonical + absolute OG URLs
  location: 'Fenton, Missouri',
  // Public contact email shown on the privacy policy. null = a clearly marked placeholder is shown instead.
  contactEmail: 'nicholaswichmer@gmail.com' as string | null,

  // Public scheduling page for the optional "book a call" card shown after the free-preview form is sent. null hides the card.
  bookingUrl: 'https://calendly.com/nicholaswichmer' as string | null,

  // The free-preview form. By default it is a Netlify Form (submissions appear in the Netlify dashboard under
  // Forms, and email notifications are set up there). Set tallyEmbedUrl to use a Tally embed instead.
  form: {
    tallyEmbedUrl: null as string | null,
    // e.g. 'https://tally.so/embed/XXXXXX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1'
  },
};

// Site-wide settings. Values left as `null` are treated as "not connected yet".
export const site = {
  name: 'Wichmer Web Design',
  tagline: 'Web design for St. Louis small businesses',
  description:
    'A free custom website preview for your St. Louis-area business. I design, build, host and maintain your site for one monthly subscription and $0 upfront build fee.',
  url: null as string | null, // set to the live domain to enable canonical + absolute OG URLs
  location: 'Fenton, Missouri',
  // Public contact email shown on the privacy policy. null = a clearly marked placeholder is shown instead.
  contactEmail: 'nicholaswichmer@gmail.com' as string | null,

  // The free-preview form.
  //  - tallyEmbedUrl: paste a Tally embed URL for a form with Business name, Email,
  //    and an optional Website/social link. While null, the page shows a clearly
  //    marked PREVIEW form that never reports a successful send.
  //  - The existing "Free Quote" Tally form (eqO8EQ) asks for name/phone/project, which
  //    is the wrong shape for this offer, so it is intentionally not reused.
  form: {
    tallyEmbedUrl: null as string | null,
    // e.g. 'https://tally.so/embed/XXXXXX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1'
  },
};

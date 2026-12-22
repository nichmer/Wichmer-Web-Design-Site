// All page copy lives here.
export const hero = {
  eyebrow: 'Are you a small business owner?',
  // Rendered as: lead + <mark>emphasis</mark> + tail, then the offer line.
  lead: 'Your next customer is searching right now.',
  emphasis: 'Can\u00A0they\u00A0find\u00A0you?',
  offerLead: 'Let’s build you a website preview',
  offerEmphasis: 'for\u00A0free.',
  offerNote: 'No more missed leads.',
  // Intro video. Fill in ONE of these to go live; with both null a "coming soon" placeholder shows.
  //   embedUrl: a YouTube/Vimeo/Loom EMBED link, e.g. 'https://www.youtube.com/embed/VIDEO_ID' (loads only when tapped)
  //   file: a video file in /public, e.g. '/intro.mp4'   poster: a thumbnail image in /public, e.g. '/intro-poster.jpg'
  video: { label: 'Watch: 60 seconds with Nick', embedUrl: null as string | null, file: null as string | null, poster: null as string | null },
  limited: { text: 'Free website previews this week', ends: 'Ends Sunday at midnight (Central)' },
  cta: 'Get my free website preview',
  flow: 'Fill out the form, get a text of your new site.',
  assurance: 'A custom preview for your business. No payment. No obligation.',
};

const DREAMHOST = 'https://www.dreamhost.com/blog/dreamhost-2026-local-business-trust-index/';

export const impression = {
  eyebrow: 'The first impression',
  headline: 'Trust starts with a website.',
  body: 'A referral, Google listing, or Facebook post gets someone curious. What they find next can decide whether they contact you.',
  big: {
    value: '39%',
    text: 'of surveyed consumers said they’d **passed on visiting or buying from a business because it had no website.**',
    source: "DreamHost's 2026 Local Business Trust Index",
    href: DREAMHOST,
  },
  stats: [
    {
      value: '72%',
      text: 'of surveyed consumers under 25 said a website is **essential** for a local business to be **credible.**',
      source: "DreamHost's 2026 Local Business Trust Index",
      href: DREAMHOST,
    },
  ],
  pains: [
    {
      title: 'If customers can’t find you online, they can find someone else in seconds.',
      icon: 'search',
      text: '',
    },
    {
      title: 'An outdated website can cost you the job before you ever get a chance to quote it.',
      icon: 'outdated',
      text: '',
    },
  ],
};

export const missed = {
  eyebrow: 'The good news',
  headline: 'Every missed call can now become a lead.',
  body: 'You can’t answer every call when you’re on a job. With a lead form built into your website, a missed call isn’t lost anymore. Customers send you what they need, and you reply when you’re free.',
  steps: [
    { title: 'They can’t reach you', text: 'You’re busy doing the work.', ringing: true },
    { title: 'They tap your form', text: 'Name, number, what they need.', clicking: true },
    { title: 'You get the lead', text: 'Straight to your phone.', inbox: true },
  ],
  winLabel: 'Included when I build your website',
  win: 'A lead form that catches the jobs you’d have missed.',
  notification: { label: 'Example inquiry', app: 'New form submission', message: 'John is inquiring about “a quote for next week”.', when: 'now' },
  stat: {
    value: 78,
    text: 'of consumers surveyed said they’ve **moved on from a business after it didn’t answer their call.**',
    sourceLabel: 'CallRail’s 2025 survey of 1,000 U.S. consumers',
    href: 'https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever',
  },
  calloutLabel: 'Illustrative example',
  callout:
    'Say you miss four inquiries a month and would normally win one in four at $600 per job. Catching them with a form is worth $600 in potential monthly revenue.',
};

export const work = {
  eyebrow: 'My work',
  headline: 'Here’s the kind of site I build.',
  // Client names are changed on purpose. Each project is described by its trade only.
  // The video and poster for each project live in /public/work.
  projects: [
    { name: 'Automotive Window Tinting', tag: 'Local service business', file: 'eclipse' },
    { name: 'Home Remodeling Contractor', tag: 'Construction and repair', file: 'remodeler' },
    { name: 'Business Consulting Firm', tag: 'Professional services', file: 'vanteq' },
    { name: 'Home Heating & Air', tag: 'Repair and installation', file: 'hvachome' },
  ],
  note: 'Client names and logos are changed to protect their privacy.',
  cta: 'Get my free website preview',
};

export const offer = {
  eyebrow: 'The monthly offer',
  headline: 'You run the business. I’ll run the website.',
  body: 'I’m Nick, a web designer in Fenton, Missouri. Building a website takes time, and keeping it current becomes another thing on your list. I’ll design it, build it, host it, and handle updates for you.',
  compare: { lead: 'Design previews can cost', was: '$299', now: '$0', tail: 'for a website preview' },
  badges: ['$0 upfront build fee', '$47 a month'],
  priceNote: 'Cancel with 30 days’ written notice. Other terms are covered on your booking call.',
  includedTitle: 'What’s included',
  included: [
    'Custom mobile-friendly design',
    'Lead form',
    'Hosting and maintenance',
    'Ongoing updates',
  ],
  cta: 'Get my free website preview',
};

export const preview = {
  eyebrow: 'Free preview',
  headline: 'Want to see what',
  headlineHot: 'yours could look like?',
  body: 'Tell me a little about your business, and I’ll put together a custom website preview. You can see the design before deciding if you want to move forward. It’s free and there’s no obligation.',
  fields: {
    business: 'Business name',
    firstName: 'First name',
    email: 'Email',
    phone: 'Phone number',
    phoneHint: 'So I can text you your preview. Only used to contact you about it.',
    services: 'Services you offer (optional)',
    servicesHint: 'List the main types of work your company does.',
    link: 'Current website or social link (optional)',
    hasWebsite: { label: 'Do you have a website right now?', options: ['No website', 'Yes, but it’s outdated', 'Yes, and it’s fine'] },
    timeline: { label: 'How soon do you want a new site?', options: ['As soon as possible', 'In the next 1 to 3 months', 'Just exploring'] },
    owner: 'I’m the owner, or I make decisions for this business.',
  },
  priceLine: 'After your free preview: $0 upfront build fee, then $47 a month. Cancel with 30 days’ written notice.',
  chooseOne: 'Please choose one.',
  choosePlaceholder: 'Choose one',
  confirmOwner: 'Please confirm this so I know you can make the decision.',
  submit: 'Get my free website preview',
  sending: 'Sending…',
  success: {
    title: 'You’re in. Request received!',
    text: 'Thanks for sending your details. I’ll start on your free website preview and be in touch soon.',
  },
  booking: {
    title: 'Want to speed things up?',
    text: 'Pick a time for a quick call and I can start on your preview with your goals in hand. This is optional.',
    cta: 'Book a call',
    skip: 'Not ready? No problem. I’ll send your preview either way.',
  },
  fine: 'No payment. No obligation.',
  consent: 'By submitting, you agree that Wichmer Web Design & Solutions may contact you about your preview by email, phone call or text message. Message and data rates may apply. Reply STOP to opt out of texts.',
};

export const process = {
  headline: 'How it works',
  steps: [
    'Fill out the free preview form',
    'I send you a preview',
    'Make it yours? Let’s hop on a call',
    'I send you the site. It’s all yours.',
  ],
  footnote: 'I’m your website guy for changes and maintenance, all for a low monthly subscription.',
};

export const start = {
  eyebrow: 'Ready to go live?',
  headline: 'Start your website.',
  body: 'You’ve seen what it could look like. Start your plan and I’ll build it, host it, and keep it current for you.',
  planTitle: 'Your website plan',
  price: '$47',
  per: 'a month',
  badges: ['$0 upfront build fee', '30 days’ notice to cancel'],
  note: 'Other terms are covered on your booking call.',
  includedTitle: 'What’s included',
  included: [
    'Custom mobile-friendly design',
    'Lead form',
    'Hosting and maintenance',
    'Ongoing updates',
  ],
  cta: 'Start my website',
  billing: 'Secure checkout by Stripe. I never see or store your card details.',
  fallbackCta: 'Get my free website preview',
  fallbackNote: 'Online checkout isn’t open yet. Start with the free preview and I’ll take it from there.',
  unsure: 'Not sure yet?',
  previewLink: 'Get your free preview first',
  callLink: 'Book a quick call',
};

// Client onboarding page (/onboarding/): final design questionnaire, agreement and payment.
export const onboarding = {
  eyebrow: 'Client onboarding',
  headline: 'Thank you for choosing Wichmer Web Design & Solutions.',
  body: 'Please take a moment to fill out the form below for your final design details, then review the agreement and complete payment.',
  timeline: [
    'Your design process starts once you’ve started your free trial below.',
    'Your monthly payments start 2 weeks later. That gives me time to finish your site before your subscription officially begins.',
  ],
  formStep: {
    title: 'Your Final Design Details',
    body: 'This takes about 5 minutes. Anything you don’t have handy, leave blank and I’ll take care of it.',
    fallback: 'Form not loading?',
    fallbackLink: 'Open it in a new tab',
    frameTitle: 'Client onboarding form',
  },
  payStep: {
    title: 'Agreement And Payment',
    body: 'Your website and its monthly maintenance, together in one simple monthly plan.',
    trialTitle: 'Start your 2-week free trial',
    dueLabel: 'Due today',
    due: '$0.00',
    afterLabel: 'After your free trial',
    price: '$47/month',
    beginsLead: 'Your subscription automatically begins on',
    beginsFallback: '14 days after you check out',
    beginsTail: ', unless canceled before that date.',
    after: 'After it begins, cancel with 30 days’ written notice.',
    agree: 'I have read and agree to the',
    agreementLink: 'Website Service Agreement',
    authorize: 'I authorize Wichmer Web Design & Solutions to charge my payment method $47 monthly following my free trial until canceled, subject to the agreement.',
    cta: 'Agree & start free trial',
    signTitle: 'Your electronic signature',
    fields: {
      legalName: 'Full legal name',
      businessName: 'Legal business name',
      positionTitle: 'Position or title',
      email: 'Email address',
      signature: 'Type your full name to sign',
      signatureHint: 'Typing your name here is your electronic signature.',
    },
    errors: {
      legalName: 'Please enter your full legal name.',
      businessName: 'Please enter your legal business name.',
      positionTitle: 'Please enter your position or title.',
      email: 'Please enter a valid email address.',
      signature: 'Type your name exactly as in “Full legal name”.',
    },
    saving: 'Saving your signature…',
    saveFailed: 'Your signature could not be saved, so you were not sent to payment. Please try again.',
    outdated: 'The agreement was just updated. Please reload this page, read it again, and then sign.',
    secure: 'Payment is handled securely by Stripe. I never see or store your card details.',
    recorded: 'When you sign, the date, time, your IP address and browser are recorded with your agreement.',
    cancelHow: 'To cancel, email',
    offNote: 'Payment isn’t connected yet. This button will turn on once the payment link is added.',
  },
  sheet: {
    title: 'Website Service Agreement',
    updated: 'Last updated',
    close: 'Close',
    agree: 'I Agree',
    page: 'Open in a new page',
  },
};

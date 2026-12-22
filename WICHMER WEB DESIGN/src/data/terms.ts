// The Website Design, Hosting & Maintenance Agreement, as shown on /onboarding/ and /onboarding/terms/.
// Source: "FINAL CONTRACT WWD (1).pdf". Changes made for the subscription-only offer ($47 a month, no upfront cost,
// billing starts 14 days after payment setup) are listed in the README notes for the owner; legal review is advised.

export const monthlyFee = '$47';
export const billingDelayDays = 14;
export const termsVersion = 'December 22, 2026';

export type Block = string | { list: string[] };
export interface Clause { id: string; title: string; blocks: Block[] }
export interface Section { id: string; title: string; clauses?: Clause[]; blocks?: Block[] }

export const termsTitle = 'Website Design, Hosting & Maintenance Agreement';

export const termsIntro: string[] = [
  'This Website Design, Hosting & Maintenance Agreement (“Agreement”) is entered into between Wichmer Web Design & Solutions (“Designer”) and the client who signs or electronically accepts it (“Client”). This Agreement becomes effective on the date the Client signs or electronically accepts it.',
  'By signing or accepting this Agreement, the Client agrees to the following terms.',
];

export const termsSections: Section[] = [
  {
    id: '1', title: 'Website Design & Development',
    clauses: [
      { id: '1.1', title: 'Project', blocks: [
        'The Designer agrees to design and develop a website for the Client based on the scope of work agreed upon by the parties and the information, content, branding, photographs, preferences, and other materials provided or approved by the Client. The specific pages, features, integrations, and other deliverables included in the initial website project may be described in a proposal, invoice, written project summary, or other written communication approved by both parties, which will be considered part of the agreed scope of work.',
      ] },
      { id: '1.2', title: 'No Upfront Website Design Fee', blocks: [
        'There is no upfront website design fee. There is no deposit, no down payment, and no final payment due before the website is launched. The cost of designing and developing the Client’s website is included in the monthly fee described in Section 2.1.',
        `The Designer will begin the design process after the Client has submitted the onboarding form and completed the payment setup. Design work will not begin until the payment setup is complete. The Client’s first monthly payment will be charged ${billingDelayDays} days after the Client completes the payment setup (the “Billing Start Date”). This gives the Designer time to complete the website before the monthly subscription begins. The period before the Billing Start Date is a free trial: nothing is charged when the Client completes the payment setup, and the Client may cancel without charge as described in Section 6.1.`,
      ] },
      { id: '1.3', title: 'Design Process & Initial Revisions', blocks: [
        'The Client will have an opportunity to review the website during the design process and request reasonable revisions consistent with the originally agreed scope and design direction. The Designer will work in good faith to create a website consistent with the Client’s approved design direction, branding, business information, and materials.',
        'Once the Client approves the final design, the initial website project will be considered complete. Requests that substantially change the previously approved design, add pages or functionality, require significant redevelopment, or otherwise materially expand the original scope may be treated as additional work and quoted separately.',
      ] },
    ],
  },
  {
    id: '2', title: 'Monthly Website Care Plan',
    clauses: [
      { id: '2.1', title: 'Monthly Fee', blocks: [
        `Beginning on the Billing Start Date described in Section 1.2, the Client agrees to pay ${monthlyFee} per month for the website and the Website Care Plan while the website remains hosted and managed through the Designer’s platform and services. The monthly fee covers both the design and development of the Client’s website and the monthly Website Care Plan.`,
        'The monthly Website Care Plan includes:',
        { list: [
          'Website hosting, SSL and platform security services',
          'Website monitoring and general upkeep',
          'Routine website maintenance',
          'Platform and software costs associated with keeping the website operational',
          'Access to the website development and management platform',
          'Technical troubleshooting related to the website',
          'Assistance with domain and DNS issues related to the website',
          'Contact form functionality checks and basic troubleshooting',
          'Routine compatibility and functionality checks',
          'Basic website performance oversight',
          'Backup and recovery functionality to the extent provided by the hosting platform',
          'General website support',
          'Up to 30 minutes of minor website content updates per month',
        ] },
        'Minor updates may include reasonable changes such as:',
        { list: [
          'Updating text',
          'Replacing existing photographs',
          'Changing business hours',
          'Updating contact information',
          'Updating staff information',
          'Making small adjustments to existing website sections',
        ] },
        'Unused monthly update time does not roll over or accumulate from month to month.',
      ] },
      { id: '2.2', title: 'Work Outside the Monthly Plan', blocks: [
        'The Website Care Plan does not include unlimited design or development work.',
        'Work outside the included 30 minutes may include, but is not limited to:',
        { list: [
          'New website pages',
          'Major redesigns',
          'New website sections requiring substantial design work',
          'Significant layout changes',
          'Custom functionality',
          'Advanced integrations',
          'Rebranding',
          'Large content additions',
          'Extensive image or media work',
          'Work exceeding the included monthly update time',
        ] },
        'The Designer will determine the price for work outside the Website Care Plan based on the scope and complexity of the request. The Client will be informed of and must approve any additional charge before paid additional work begins.',
      ] },
    ],
  },
  {
    id: '3', title: 'Client Responsibilities & Communication',
    clauses: [
      { id: '3.1', title: 'Client Materials', blocks: [
        'The Client agrees to provide accurate and timely information reasonably necessary to complete and maintain the website, including, when applicable:',
        { list: [
          'Business information',
          'Contact information',
          'Service descriptions',
          'Logos and branding',
          'Photographs',
          'Testimonials',
          'Pricing or service information',
          'Policies and disclosures',
          'Other requested website content',
        ] },
        'The Client is responsible for reviewing the website for accuracy before final approval.',
      ] },
      { id: '3.2', title: 'Rights to Client Materials', blocks: [
        'The Client represents that it owns or otherwise has the legal right to use all logos, photographs, text, trademarks, videos, testimonials, and other materials supplied to the Designer. The Client is responsible for the accuracy and legality of its business claims, advertising statements, pricing, policies, offers, and other Client-provided content.',
        'The Client grants the Designer permission to use Client-provided intellectual property solely as reasonably necessary to design, develop, host, maintain, and support the website.',
      ] },
      { id: '3.3', title: 'Point of Contact', blocks: [
        'The Client will designate a primary point of contact who is authorized to provide feedback, approve revisions, approve additional work, and make decisions regarding the website. Unless otherwise agreed, the Designer may rely on instructions and approvals received from that individual as instructions and approvals from the Client.',
      ] },
      { id: '3.4', title: 'Project Delays', blocks: [
        'The Designer will make reasonable efforts to complete the website in a timely manner. Project timelines may be extended if the Client delays providing requested information, content, approvals, photographs, feedback, account access, or other materials necessary to complete the project. If the Client becomes unresponsive for an extended period, the Designer may pause the project and reschedule completion based on the Designer’s availability. The Designer is not responsible for delays caused by the Client or circumstances outside the Designer’s reasonable control.',
      ] },
    ],
  },
  {
    id: '4', title: 'Changes in Scope',
    blocks: [
      'The Client agrees to promptly inform the Designer of any requested changes that may affect the scope of the project. Any request that materially changes the originally agreed design, number of pages, functionality, integrations, content requirements, or other project specifications may constitute a change in scope. The Designer is not required to perform work outside the agreed scope that is included in the monthly fee. Any additional work and associated pricing will be communicated to and approved by the Client before that additional paid work begins.',
    ],
  },
  {
    id: '5', title: 'Website Ownership & Licenses',
    clauses: [
      { id: '5.1', title: 'Client Ownership', blocks: [
        'Upon payment of the first monthly fee, the Client owns the custom website design and Client-provided content created or assembled specifically for the Client, subject to applicable third-party platform, software, font, stock media, plugin, template, and licensing restrictions. The Client retains ownership of its business name, logos, photographs, trademarks, written materials, and other branding or content supplied by the Client. Drafts, unused concepts, rejected designs, internal working files, processes, reusable components, general techniques, and other materials not incorporated into the final website remain the property of the Designer unless otherwise agreed in writing.',
      ] },
      { id: '5.2', title: 'Hosting Does Not Affect Ownership', blocks: [
        'The website may be hosted and managed through the Designer’s hosting and platform accounts while the Client maintains the Website Care Plan. Hosting the website through the Designer does not give the Designer ownership of the Client’s business, branding, or Client-owned website content.',
      ] },
      { id: '5.3', title: 'Designer Portfolio Rights', blocks: [
        'The Client grants the Designer permission to display the completed website, the Client’s business name, and reasonable screenshots or representations of the completed work in the Designer’s portfolio, website, social media, marketing materials, and other materials used to showcase the Designer’s work. The Designer may not sell or license the Client’s custom website to another business as though it were that business’s custom work.',
      ] },
    ],
  },
  {
    id: '6', title: 'Cancellation & Website Transfer',
    clauses: [
      { id: '6.1', title: 'Cancellation', blocks: [
        'Before the Billing Start Date, the Client may cancel at any time by written notice, including email or text message, and will not be charged. A Client who cancels before the first monthly fee is paid receives no ownership of, or right to use or receive, the website design or any work prepared by the Designer. The Client’s own materials remain the Client’s property.',
        'After the Billing Start Date, either the Client or Designer may terminate the ongoing Website Care Plan by providing 30 days’ written notice. Cancellation of the monthly Website Care Plan does not entitle the Client to a refund of monthly fees already earned or paid.',
      ] },
      { id: '6.2', title: 'Transfer Upon Cancellation', blocks: [
        'If the Client cancels the Website Care Plan but wishes to keep the website operational, the Client will become responsible for obtaining and paying for its own compatible hosting or platform account. The Client is solely responsible for all future platform, hosting, domain, software, email, SMS, telephone, or other third-party charges associated with operating the website. Third-party platform pricing and transfer policies are controlled by the applicable provider and may change. The Designer does not guarantee that the Client’s future independent platform cost will remain any specific amount. If the Client chooses to move the website to an entirely different platform requiring rebuilding, recreation, redesign, manual migration, or custom development, such work is not included in the free standard account-transfer assistance and may be quoted separately. Once the transfer has been completed, the Designer will no longer be responsible for hosting, maintaining, updating, monitoring, or supporting the website unless the parties enter into a new written agreement.',
      ] },
      { id: '6.3', title: 'Client Cooperation With Transfer', blocks: [
        'If the Designer terminates the Website Care Plan, the Designer will provide at least 30 days’ written notice and will reasonably assist the Client with transferring the website code and needed software for use. The Client agrees to timely provide any information, account setup, authorization, payment method, or other cooperation reasonably necessary to complete the transfer. If the Client fails to respond or provide the cooperation necessary to complete the transfer within 30 days after the termination date, the Designer’s obligation to continue hosting, maintaining, or paying platform costs for the website will end. The Designer may discontinue hosting and related services after providing final written notice to the Client. The Designer will make reasonable efforts to preserve or provide available transfer information before discontinuing services; however, the Designer will not be required to maintain an active paid platform account indefinitely because of the Client’s failure to cooperate with the transfer.',
      ] },
    ],
  },
  {
    id: '7', title: 'Billing, Nonpayment & Refunds',
    clauses: [
      { id: '7.1', title: 'Recurring Billing', blocks: [
        `The Client authorizes the Designer and its payment processor to charge the Client’s designated payment method ${monthlyFee} each month for the website and the Website Care Plan beginning on the Billing Start Date and continuing until the Website Care Plan is terminated in accordance with this Agreement.`,
      ] },
      { id: '7.2', title: 'Nonpayment', blocks: [
        'If a payment becomes past due, the Designer may provide the Client with notice and a reasonable opportunity to bring the account current. If payment remains outstanding, the Designer reserves the right to suspend ongoing maintenance, support, platform access, and/or hosting services until the outstanding balance is paid. Suspension for nonpayment does not transfer ownership of the Client’s branding or Client-owned website content to the Designer.',
      ] },
      { id: '7.3', title: 'Refunds', blocks: [
        'Because website design and development are customized professional services, monthly fees are non-refundable once charged. Once the Client has approved the final website design or the website has been launched, all fees paid are considered earned and non-refundable. Dissatisfaction after approval, changes in the Client’s business circumstances, a decision to discontinue the website, or a later decision not to use the completed website does not entitle the Client to a refund for fees already paid or work already completed.',
      ] },
    ],
  },
  {
    id: '8', title: 'Third-Party Services',
    blocks: [
      'The website may rely on third-party services including GitHub, domain registrars, DNS providers, email providers, APIs, integrations, plugins, payment processors, or other technology providers. The Designer does not control these third parties and is not responsible for outages, service interruptions, security incidents, policy changes, price changes, discontinued features, or failures caused solely by third-party providers outside the Designer’s reasonable control. The Designer will make reasonable efforts to assist with website-related issues involving third-party services when those services fall within the Designer’s management responsibilities.',
    ],
  },
  {
    id: '9', title: 'No Guarantee of Business Results',
    blocks: [
      'The Designer does not guarantee that the website will produce any specific number of customers, leads, sales, inquiries, website visitors, search engine rankings, revenue, or other business results. Unless separately agreed to in writing, the Website Care Plan does not include ongoing search engine optimization (SEO), paid advertising, social media management, lead generation, or marketing campaign management.',
      'The Designer’s responsibility is limited to providing the website design, hosting, maintenance, and support services described in this Agreement.',
    ],
  },
  {
    id: '10', title: 'Limitation of Liability',
    blocks: [
      'To the fullest extent permitted by applicable law, the Designer will not be liable for indirect, incidental, special, consequential, or punitive damages arising from or relating to the website or services, including lost profits, lost revenue, lost business opportunities, loss of data, or business interruption. The Designer is not responsible for damages resulting from inaccurate or unlawful materials supplied or approved by the Client, unauthorized changes made by the Client or third parties, or failures of third-party platforms or services outside the Designer’s reasonable control. To the fullest extent permitted by applicable law, the Designer’s total liability arising from this Agreement will not exceed the amount actually paid by the Client to the Designer under this Agreement during the six months immediately preceding the event giving rise to the claim. Nothing in this Agreement is intended to exclude or limit liability that cannot legally be excluded or limited under applicable law.',
    ],
  },
  {
    id: '11', title: 'Independent Contractor',
    blocks: [
      'The Client is engaging the Designer as an independent contractor.',
      'Nothing in this Agreement creates an employment relationship, partnership, joint venture, franchise, fiduciary relationship, or agency relationship between the parties. Neither party has authority to make commitments or enter into agreements on behalf of the other unless expressly authorized in writing.',
    ],
  },
  {
    id: '12', title: 'Choice of Law',
    blocks: [
      'This Agreement and any dispute arising from or relating to it will be governed by the laws of the State of Missouri, without regard to conflict-of-law principles. The parties agree that any legal proceeding arising from this Agreement will be brought in a court of competent jurisdiction in Missouri, unless otherwise required by applicable law.',
    ],
  },
  {
    id: '13', title: 'Communication & Electronic Approval',
    blocks: [
      'Email, text message, electronic signature, or another mutually accepted written electronic communication may be used for project approvals, revision requests, additional-work approvals, notices, and cancellation requests. The Client is responsible for maintaining current contact and billing information. Electronic signatures and electronic acceptance of this Agreement will have the same effect as handwritten signatures to the extent permitted by applicable law.',
    ],
  },
  {
    id: '14', title: 'General Terms',
    clauses: [
      { id: '14.1', title: 'Entire Agreement', blocks: [
        'This Agreement, together with any incorporated written scope of work, proposal, or approved project specifications, represents the entire agreement between the Client and Designer concerning the services described herein and supersedes prior discussions or understandings regarding those services.',
      ] },
      { id: '14.2', title: 'Amendments', blocks: ['Any material amendment to this Agreement must be agreed upon in writing by both parties.'] },
      { id: '14.3', title: 'Severability', blocks: ['If any provision of this Agreement is determined to be invalid or unenforceable, the remaining provisions will remain in effect to the fullest extent permitted by law.'] },
      { id: '14.4', title: 'Waiver', blocks: ['A party’s failure to enforce any provision of this Agreement on one occasion does not waive that party’s right to enforce that provision in the future.'] },
      { id: '14.5', title: 'Assignment', blocks: ['Neither party may assign or delegate any of its rights or obligations under this Agreement without the prior written consent of the other party, which consent shall not be unreasonably withheld, conditional, or delayed. Any purported assignment in violation of this section is void.'] },
    ],
  },
  {
    id: '15', title: 'Electronic Signatures & Acceptance',
    blocks: [
      'By selecting “Agree & start free trial,” the Client electronically signs this Agreement and agrees to be bound by its terms. The Client confirms that they are authorized to enter into this Agreement on behalf of the identified business.',
      'Both parties consent to conducting this transaction electronically and agree that electronic acceptance has the same effect as a handwritten signature.',
      'Service Provider: Nicholas Wichmer, doing business as Wichmer Web Design & Solutions.',
      'This Agreement becomes effective upon the Client’s electronic acceptance.',
    ],
  },
];

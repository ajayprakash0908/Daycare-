export const SITE = {
  brand: 'JobGen.AI',
  legalName: 'JobGen AI Pty Ltd',
  abn: '71 696 826 561',
  address: 'Level 49, 8 Parramatta Square, Parramatta NSW 2150',
  phoneDisplay: '+61 2 8395 0088',
  phoneHref: 'tel:+61283950088',
  email: 'hello@jobgen.ai',
  emailHref: 'mailto:hello@jobgen.ai',
  demoUrl: 'https://calendly.com/jobgen-demo/30min',
  contactUrl: 'https://jobgen.ai/contact/',
  pricingUrl: 'https://jobgen.ai/pricing/',
  faqUrl: 'https://jobgen.ai/faq/',
  securityUrl: 'https://jobgen.ai/privacy/#security',
  testCallsUrl: 'https://jobgen.ai/blog/ai-receptionist-test-calls-australia/',
  homeUrl: 'https://jobgen.ai/',
  industriesUrl: 'https://jobgen.ai/industries/',
  pageUrl: 'https://jobgen.ai/industries/daycare/',
  canonicalUrl: 'https://jobgen.ai/industries/daycare/',
  logoSrc: '../../assets/jobgen-logo.png',
  lastReviewed: '28 December 2026',
};

export const SEO = {
  title: 'AI Receptionist for Small Daycares | JobGen.AI',
  description:
    'Run a small daycare or family day care? Jenny answers parent calls while you care for children and Olivia follows up enquiries. Book a demo.',
  ogImage: 'https://jobgen.ai/assets/og-daycare.jpg',
  locale: 'en_AU',
};

export const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brand,
    legalName: SITE.legalName,
    url: SITE.homeUrl,
    logo: 'https://jobgen.ai/assets/jobgen-logo.png',
    email: SITE.email,
    telephone: SITE.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Level 49, 8 Parramatta Square',
      addressLocality: 'Parramatta',
      addressRegion: 'NSW',
      postalCode: '2150',
      addressCountry: 'AU',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Receptionist for Small Daycares',
    serviceType: 'AI Phone Receptionist and Lead Follow-Up',
    description: SEO.description,
    url: SITE.pageUrl,
    areaServed: {
      '@type': 'Country',
      name: 'Australia',
    },
    provider: {
      '@type': 'Organization',
      name: SITE.brand,
      url: SITE.homeUrl,
    },
    offers: {
      '@type': 'Offer',
      price: '99',
      priceCurrency: 'AUD',
      url: SITE.pricingUrl,
      description: 'From $99/month AUD incl. GST, 300 call minutes, no lock-in contract.',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE.homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Industries',
        item: SITE.industriesUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Daycare',
        item: SITE.pageUrl,
      },
    ],
  },
];

export const NAV_LINKS = [
  { label: 'The problem', href: '#problem' },
  { label: 'Jenny', href: '#jenny' },
  { label: 'Olivia', href: '#olivia' },
  { label: 'Workflows', href: '#workflows' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO = {
  eyebrow: 'AI RECEPTIONIST · DAYCARE & FAMILY DAY CARE',
  headlineStart: 'Your hands are full.',
  headlineTeal: 'Jenny takes the call.',
  lead: 'For family day care educators and small daycares run by the owner: Jenny takes messages and books visits, so you stay with the children.',
  primaryCta: 'Book a free demo',
  secondaryCta: 'Hear a sample call',
  chips: ['Answers 24/7', 'Takes clear messages', 'Books visits', 'You stay in charge'],
  image: '/assets/jenny-portrait.jpg',
  imageAlt: 'Jenny, AI receptionist for small daycares, smiling on the phone in a bright Australian daycare office',
  incomingLabel: 'INCOMING CALL · 12:20 PM',
  incomingQuote: '“Do you have a spot on Thursdays?”',
  bookedLabel: 'BOOKED',
  bookedText: 'Family visit, Saturday 11:00 am',
};

export const TICKER_PHRASES = [
  'NEVER MISS A CALL',
  'NEVER MISS A VISIT',
  'NEVER LEAVE THE FLOOR',
];

export const PROBLEMS = {
  eyebrow: 'THE PROBLEM',
  headlineStart: 'When you run the daycare yourself,',
  headlineTeal: 'you cannot stop to answer the phone.',
  intro:
    'In a family day care or owner-operated centre, you are the educator, the cook, the cleaner and the office. Parent calls always seem to land at the busiest moment.',
  photo: '/assets/daycare-naptime.jpg',
  photoAlt: 'Calm daycare rest area prepared for afternoon nap time with wooden cots and soft blankets (illustrative image)',
  photoCaption: 'Rest time and meal times leave no spare hands for incoming calls.',
  cards: [
    {
      title: 'Nap time and meal time calls',
      body: 'The phone rings while you are settling toddlers or serving lunch, when stepping away is not an option.',
    },
    {
      title: 'No receptionist',
      body: 'Small services rarely have a front-desk person to pick up enquiries while educators stay on the floor.',
    },
    {
      title: 'Evening call-backs',
      body: 'After close, you still have messages to return before families call another service down the road.',
    },
    {
      title: 'Casual day requests',
      body: 'Parents ask about one-off swap days or extra mornings, and you need a clear note before approving.',
    },
    {
      title: 'Same questions about hours and meals',
      body: 'Callers keep asking about opening hours, location, daily routines and what food is included.',
    },
    {
      title: 'Sick-day messages',
      body: 'Early morning calls letting you know a child is unwell can get buried beneath other texts.',
    },
    {
      title: 'Visit bookings by text back and forth',
      body: 'Trying to lock in an after-hours walkthrough takes days of missed calls and overlapping messages.',
    },
    {
      title: 'Spot opens and no one is told',
      body: 'When a child moves up or leaves, a weekday spot can sit empty while old enquiries go cold.',
    },
  ],
};

export const CALCULATOR = {
  eyebrow: 'ESTIMATE THE GAP',
  headlineStart: 'What missed enquiries',
  headlineTeal: 'could be worth.',
  intro:
    'Adjust the sliders to reflect your own service. These are your numbers, not ours.',
  disclaimer: 'This is an estimate, not a forecast.',
  modes: [
    {
      id: 'fdc',
      label: 'Family day care',
      defaults: { missed: 3, value: 18000, conversion: 30 },
    },
    {
      id: 'centre',
      label: 'Small centre',
      defaults: { missed: 6, value: 22000, conversion: 35 },
    },
  ],
  sliders: {
    missed: { label: 'Missed enquiries per week', min: 1, max: 20, step: 1 },
    value: { label: 'Yearly fees per child (AUD)', min: 5000, max: 40000, step: 1000 },
    conversion: { label: 'Conversion share (%)', min: 10, max: 80, step: 5 },
  },
  resultLabel: 'ESTIMATED YEARLY VALUE',
  ctaLabel: 'Book a free demo',
};

export const JENNY = {
  eyebrow: 'MEET JENNY · INBOUND',
  headlineStart: 'Your calm, steady voice',
  headlineTeal: 'while you care.',
  portrait: '/assets/jenny-portrait.jpg',
  portraitAlt: 'Illustration representing Jenny, JobGen.AI inbound voice assistant',
  portraitCaption: 'Illustration',
  checks: [
    'Answers while you care for children',
    'Shares approved hours, location and meal details',
    'Takes preferred days and the child’s age',
    'Books visits outside care hours',
    'Records sick-day messages clearly',
    'Logs casual day requests for your approval',
    'Flags urgent calls for human follow-up',
    'Sends a clear summary to your phone',
  ],
  ctaLabel: 'See Jenny live',
  callHeader: 'SAMPLE CALL · 12:20 PM',
  callCaption: 'Illustrative call',
  messages: [
    {
      from: 'jenny',
      text: 'Hello, thanks for calling Little Gumtree Family Day Care. I’m Jenny, an AI receptionist. Our educator is with the children right now — how can I help?',
    },
    {
      from: 'caller',
      text: 'Hi, I’m looking for a spot on Thursdays for my two-year-old starting next month.',
    },
    {
      from: 'jenny',
      text: 'I can take your details for our educator to review. She confirms all places personally. Would you like to book a short visit outside care hours?',
    },
    {
      from: 'caller',
      text: 'Yes, Saturday morning would work well for us.',
    },
    {
      from: 'jenny',
      text: 'Great. I have Saturday at 11:00 am open. Can I take your name and mobile number so I can send a confirmation text?',
    },
  ],
  summary: [
    { label: 'Type', value: 'New enquiry · Thursday spot' },
    { label: 'Booked', value: 'Family visit, Sat 11:00 am' },
    { label: 'Confirmation', value: 'SMS + Google Calendar' },
    { label: 'Routed to', value: 'Owner educator for review' },
  ],
};

export const OLIVIA = {
  eyebrow: 'MEET OLIVIA · FOLLOW-UP',
  headlineStart: 'Every enquiry',
  headlineTeal: 'gently followed through.',
  intro:
    'While Jenny answers incoming calls, Olivia handles agreed outbound follow-up within permitted calling hours, with consent and Do Not Call Register checks.',
  steps: [
    { num: '1', title: 'Message or enquiry', body: 'A parent leaves a call or website message asking about days.' },
    { num: '2', title: 'Call back', body: 'Olivia follows up inside permitted hours to share next steps.' },
    { num: '3', title: 'Visit', body: 'Reminders go out before the walkthrough so families show up ready.' },
    { num: '4', title: 'Start date', body: 'Approved families receive form and start-date reminders.' },
  ],
  chips: [
    'Visit reminders',
    'Enquiry follow-up',
    'Spot-available calls',
    'Start date reminders',
    'Holiday closure notices',
    'Form reminders',
  ],
  duoCard: {
    jennyName: 'Jenny',
    jennyRole: 'Inbound receptionist',
    jennyDesc: 'Answers every parent call, shares approved service details, records messages and books visits.',
    jennyImg: '/assets/jenny-portrait.jpg',
    oliviaName: 'Olivia',
    oliviaRole: 'Follow-up agent',
    oliviaDesc: 'Calls back enquiries, fills open spots and sends reminders via SMS, Gmail or permitted outbound calls.',
    oliviaImg: '/assets/olivia-portrait.jpg',
  },
};

export const WORKFLOWS = {
  eyebrow: 'SIX WORKFLOWS',
  headlineStart: 'Practical help for',
  headlineTeal: 'everyday daycare tasks.',
  items: [
    {
      lead: 'JENNY LEADS',
      tagClass: 'navy',
      title: 'Visit booking',
      body: 'Jenny offers times outside care hours and adds the visit directly to Google Calendar or Outlook.',
    },
    {
      lead: 'OLIVIA LEADS',
      tagClass: 'teal',
      title: 'Spot-available call',
      body: 'When a weekday opens up, Olivia contacts families who opted in to hear about upcoming places.',
    },
    {
      lead: 'JENNY LEADS',
      tagClass: 'navy',
      title: 'Sick-day message',
      body: 'Early morning absence calls are captured cleanly and summarised straight to your phone.',
    },
    {
      lead: 'OLIVIA LEADS',
      tagClass: 'teal',
      title: 'Enquiry follow-up',
      body: 'New website or missed-call enquiries receive a polite call-back within permitted Australian hours.',
    },
    {
      lead: 'JENNY LEADS',
      tagClass: 'navy',
      title: 'Casual day request',
      body: 'Jenny takes the requested date and child’s details, leaving final approval with you.',
    },
    {
      lead: 'OLIVIA LEADS',
      tagClass: 'teal',
      title: 'Holiday notices',
      body: 'Send closure dates and return reminders by SMS or email with a working unsubscribe option.',
    },
  ],
  extras: [
    {
      title: 'Meeting booking tool',
      body: 'Share a clean booking link for family visits and introductory chats synced to Google Calendar or Outlook.',
    },
    {
      title: 'Lead-generating website',
      body: 'Need a simple, mobile-friendly daycare site? We can build one with enquiry forms connected directly to your follow-up flow.',
    },
  ],
};

export const COMPARE = {
  eyebrow: 'SIDE BY SIDE',
  headlineStart: 'A quieter phone.',
  headlineTeal: 'Clearer mornings.',
  withoutLabel: 'Without JobGen',
  withLabel: 'With JobGen',
  withoutItems: [
    'Phone rings at nap time while you settle children',
    'You return missed calls late at night after close',
    'Messages sit scattered across your mobile and texts',
    'Open weekday spots stay empty for weeks',
    'Holiday closure notices are sent one by one',
  ],
  withItems: [
    'Jenny answers nap-time calls so the room stays calm',
    'Enquiries are summarised during the day for one quick review',
    'Visit requests, sick-day notes and casual requests arrive in order',
    'Olivia calls opted-in families when a spot becomes available',
    'Holiday notices go out cleanly by SMS or email with opt-out',
  ],
};

export const AUDIENCES = {
  eyebrow: 'WHO IT FITS',
  headlineStart: 'Built for how your',
  headlineTeal: 'daycare is run.',
  ctaLabel: 'Book a free demo',
  cards: [
    {
      title: 'Family day care educators',
      body: 'Stay focused on small groups in your home while Jenny takes every parent call and books visits.',
    },
    {
      title: 'Home-based daycares',
      body: 'Keep your personal mobile quiet during meal and rest times with structured message summaries.',
    },
    {
      title: 'Small private daycares',
      body: 'Owner-operators get consistent phone cover without needing a full-time reception desk.',
    },
    {
      title: 'Occasional care services',
      body: 'Capture flexible day requests cleanly so you can approve sessions based on your ratios.',
    },
    {
      title: 'Family day care coordination units',
      body: 'Route general parent enquiries and capture days needed before passing leads to educators.',
    },
    {
      title: 'New services building enrolments',
      body: 'Answer every enquiry from day one and keep prospective families warm until your open date.',
    },
  ],
};

export const HOW_IT_WORKS = {
  eyebrow: 'HOW IT WORKS',
  headlineStart: 'Three simple steps',
  headlineTeal: 'to go live.',
  steps: [
    {
      num: '01',
      title: 'Tell us your hours, spots and rules',
      body: 'Share your opening hours, meal info, visit windows and what Jenny should never decide on her own.',
    },
    {
      num: '02',
      title: 'Connect your calendar',
      body: 'Link Google Calendar, Outlook, Gmail and SMS so visits and summaries land where you already look.',
    },
    {
      num: '03',
      title: 'Test calls then go live',
      body: 'Try real test calls, tune the wording until it sounds like your service, then switch it on.',
    },
  ],
  pilotTitle: 'Start small with a focused pilot',
  pilotBody:
    'Begin with after-hours enquiries and one agreed measure, such as booked visits or returned messages, before widening to daytime overflow.',
  pricingLine: 'From $99/month AUD incl. GST · 300 call minutes · No lock-in contract.',
  pricingLinkLabel: 'View current pricing',
};

export const TRUST = {
  eyebrow: 'TRUST & SAFETY',
  headlineStart: 'Clear boundaries.',
  headlineTeal: 'You stay in charge.',
  scopeNote:
    'Jenny does not confirm a place, approve pick-up changes or give health advice. Those decisions stay with the educator. Urgent safety or wellbeing calls go to a person under your protocol — and 000 in an emergency.',
  photo: '/assets/daycare-trust.jpg',
  photoAlt: 'Tidy daycare educator desk with a clipboard checklist and closed laptop in a sunlit room (illustrative image)',
  checks: [
    {
      title: 'Controlled access',
      body: 'Jenny only shares the hours, location, meal details and rules you approve.',
    },
    {
      title: 'Call escalation',
      body: 'Complex or sensitive enquiries are flagged clearly for you or your coordinator to call back.',
    },
    {
      title: 'Urgent and safety handling',
      body: 'Calls about safety, wellbeing or emergencies follow your escalation protocol, directing emergencies to 000.',
    },
    {
      title: 'Human oversight',
      body: 'You review every enquiry summary, approve casual days and confirm all enrolment places.',
    },
    {
      title: 'Handling of information',
      body: 'We explain upfront that Jenny is an AI. Outbound calls respect consent, Do Not Call Register checks, permitted hours (weekdays 9 am–8 pm, Saturdays 9 am–5 pm, no Sundays or national public holidays) and unsubscribe links on SMS and email.',
    },
  ],
  complianceTitle: 'Regulatory context for Australian services (general information, not legal advice)',
  complianceDate: 'Checked: 28 December 2026',
  complianceIntro:
    'JobGen.AI supports your service’s own process — it does not replace legal advice or guarantee compliance with any law. Review how these areas apply to your service:',
  complianceLinks: [
    {
      label: 'Privacy of children’s information (OAIC)',
      href: 'https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/children-and-young-people',
    },
    {
      label: 'National Quality Framework for approved services (ACECQA)',
      href: 'https://www.acecqa.gov.au/',
    },
    {
      label: 'Do Not Call & telemarketing rules (ACMA)',
      href: 'https://www.acma.gov.au/avoid-sending-spam-or-making-unwanted-calls',
    },
    {
      label: 'Working with Children & state child safe obligations (National Office for Child Safety)',
      href: 'https://www.childsafety.gov.au/',
    },
  ],
};

export const FAQ = {
  eyebrow: 'FAQ',
  headlineStart: 'Common questions from',
  headlineTeal: 'small daycare owners.',
  items: [
    {
      q: 'What happens when parents call at nap time?',
      a: 'Jenny answers calmly, lets the caller know she is an AI receptionist, answers approved questions about your hours or meals, and sends a clear summary to your phone so the room stays quiet.',
    },
    {
      q: 'Can Jenny book family visits outside care hours?',
      a: 'Yes. You choose the visit windows — such as evenings or Saturday mornings — and Jenny books only inside those available slots on Google Calendar or Outlook.',
    },
    {
      q: 'How are casual day requests handled?',
      a: 'Jenny takes the parent’s name, the child’s age and the day requested. She lets the parent know you will confirm personally based on your spaces and ratios.',
    },
    {
      q: 'Can parents leave sick-day messages?',
      a: 'Yes. Morning absence messages are captured with the child’s name, reason if shared, and expected return, then sent straight to you for review.',
    },
    {
      q: 'What does it cost for a small service?',
      a: 'Plans start from $99/month AUD incl. GST, including 300 call minutes and no lock-in contract. Always check the pricing page for current inclusions.',
    },
    {
      q: 'Do I have to give up my own mobile number?',
      a: 'No. You can forward unanswered calls or after-hours calls from your mobile or service number, or use a dedicated number for enquiries.',
    },
    {
      q: 'How are data and privacy handled?',
      a: 'We link directly to our security and privacy documentation so you can review how data is handled before connecting your service. Jenny asks only for the details you approve.',
    },
    {
      q: 'How do we get started?',
      a: 'Book a free 30-minute demo. We map out your hours, rules and calendar, run test calls together, and go live once you are comfortable with how Jenny sounds.',
    },
  ],
};

export const CTA = {
  headline: 'Ready to put the phone down and stay with the children?',
  sub: 'Book a free 30-minute demo and hear how Jenny fits a small daycare.',
  primaryLabel: 'Book your free demo',
  secondaryLabel: 'Call +61 2 8395 0088',
};

export const RELATED_LINKS = [
  { label: 'Pricing', href: SITE.pricingUrl },
  { label: 'FAQ', href: SITE.faqUrl },
  { label: 'Security & Privacy', href: SITE.securityUrl },
  { label: 'AI receptionist test calls', href: SITE.testCallsUrl },
  { label: 'Childcare', href: 'https://jobgen.ai/industries/childcare/' },
  { label: 'Coaching', href: 'https://jobgen.ai/industries/coaching/' },
];

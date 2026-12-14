// Shared site content. Page-specific headlines live in each page file under src/pages/.
// Anything marked TODO is a placeholder to confirm before launch.

export const site = {
  brand: 'bappysocials',
  name: 'Alamgir Hossain',
  nickname: 'Bappy',
  role: 'Done-for-you client acquisition for coaches',
  location: 'Dhaka, Bangladesh',
  title: 'bappysocials | Done-for-You Client Acquisition for Coaches',
  description:
    "I build and run the Instagram, LinkedIn and email system that turns a coach's expertise into booked discovery calls. Done for you. Book a free clarity call.",

  cta: 'Book a Free Clarity Call',
  bookUrl: '/book/',

  // TODO: Trafft booking. Paste EITHER the full embed code Trafft gives you into bookingEmbed
  // (between the backticks, scripts included), OR just the booking page link into calendarUrl.
  // bookingEmbed wins if both are set. Both empty = "calendar is being set up" panel on /book/.
  // Kit (kit.com) form each quiz sends its leads to, by quiz slug. The number is the form ID in Kit.
  // resultField = the Kit custom field that stores the person's quiz result.
  quizForms: {
    'client-blocker': { action: 'https://app.kit.com/forms/10330532/subscriptions', resultField: 'client_blocker_result' },
    'coach-brand-type': { action: 'https://app.kit.com/forms/10330538/subscriptions', resultField: 'coach_brand_type_result' },
    'content-gap': { action: 'https://app.kit.com/forms/10330546/subscriptions', resultField: 'content_gap_result' },
  } as Record<string, { action: string; resultField: string }>,

  bookingEmbed: `<div class="embedded-booking" data-url="https://bappysocials.trafft.com" data-query="&t=s&uuid=b26ac716-0840-43fa-b2dd-ec49bda2ed59" data-lang="en" data-autoresize="0" data-showsidebar="1" data-autoscroll="1" data-showservices="0" style="min-width: 320px; height: 768px;"></div><script type="text/javascript" src="https://bappysocials.trafft.com/embed.js" async></script>`,
  calendarUrl: 'https://bappysocials.trafft.com/',

  // TODO: confirm these
  email: 'hello@bappysocials.com',
  instagram: 'https://www.instagram.com/ahbsocials/',
  instagramHandle: '@ahbsocials',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name/' (empty = hidden)
  reviewsUrl: '', // link to your reviews profile, proof for 1,300+ reviews (empty = hidden)
  photo: '/alamgir.webp', // 1080x1350, made from photo-source/alamgir-cutout.png (empty = initials badge)
  gaId: '', // Google Analytics 4 ID, e.g. 'G-XXXXXXX' (empty = no analytics)
} as const;

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'My Approach', href: '/#method' },
  { label: 'About', href: '/about/' },
];

// Timeline: online marketing since 2016, freelancing on Fiverr since 2020.
export const stats = [
  { value: '10', label: 'years in online marketing' },
  { value: '1,400+', label: 'clients served' },
  { value: '2,200+', label: 'projects delivered' },
  { value: '1,300+', label: 'five-star reviews' },
];

// Work experience, oldest first (About page timeline).
export const experience: { year: string; title: string; text: string }[] = [
  {
    year: '2016',
    title: 'CPA and affiliate marketer',
    text: 'I started in internet marketing as a CPA and affiliate marketer, working with networks such as MaxBounty, ClickDealer, AffForce and MediaHub.',
  },
  {
    year: '2020',
    title: 'Social media manager on Fiverr',
    text: 'I began freelancing on Fiverr. Since then I have helped 1,400+ clients and completed 2,200+ projects, focused on Instagram organic growth and engagement.',
  },
  {
    year: '2025',
    title: 'Building my own brand',
    text: 'I started building my personal brand on Instagram and LinkedIn, sharing what I learn from client work. It is still early, and I am building it in public.',
  },
  {
    year: 'Today',
    title: 'bappysocials',
    text: 'I build and run the full client-acquisition system for coaches, done for you: content, lead magnet, emails and DMs, from first post to booked call.',
  },
];

export const weeklyHours = '1 to 2'; // TODO: confirm the real weekly time from the client

// The CLICK Method™: the funnel, one letter per step.
export const methodName = 'The CLICK Method™';

// serviceId links the step to the service that runs it; the leak shown on the card is that service's `breaks` line.
export const funnel: { step: string; text: string; serviceId?: string }[] = [
  { step: 'Content', text: 'Your ideal clients see posts on Instagram and LinkedIn about the problem they have right now.', serviceId: 'content' },
  { step: 'Lead magnet', text: 'Readers who want more take a free quiz, checklist or guide and leave their email.', serviceId: 'landing' },
  { step: 'Inbox', text: 'Regular emails land in their inbox and keep you in touch until they are ready to talk.', serviceId: 'email' },
  { step: 'Call', text: 'A comment, DM or email reply turns into a discovery call booked on your calendar.', serviceId: 'conversations' },
  { step: 'Kick-off', text: 'You take the call. People who fit your offer sign up and start working with you.' },
];

export const pathSteps = funnel.map((f) => f.step);

export type IconName =
  | 'compass' | 'pen' | 'chat' | 'mail' | 'magnet' | 'target' | 'calendar' | 'check' | 'x'
  | 'arrow-right' | 'arrow-down' | 'instagram' | 'linkedin' | 'menu' | 'plus' | 'star' | 'pin' | 'user';

export const services: {
  id: string;
  name: string;
  short: string; // one line, used on the home page cards
  icon: IconName;
  leak: string; // "The leak it fixes"
  handsOn: string; // "What it hands on" (system table)
  breaks: string; // "What breaks without it" (system table)
  included: string[];
  walkAway: string;
  link: { label: 'Feeds into' | 'Works with'; text: string };
  start?: string;
}[] = [
  {
    id: 'positioning',
    name: 'Positioning Sprint',
    short: 'One clear sentence about who you help, what changes for them, and why you.',
    icon: 'compass',
    leak: 'Coaches whose prospects cannot say in one sentence why they should pick them, or who rely on referrals because people who find them online do not understand what they do.',
    handsOn: 'One clear message used in every post, bio, page and email',
    breaks: 'Your posts, bio and emails sound like every other coach in your niche',
    link: { label: 'Feeds into', text: 'Every other part. Your message becomes the base for content, your DM replies, email copy and the landing page.' },
    included: [
      'A positioning conversation and a review of your offer, audience and current profile.',
      'One clear sentence: who you help, what changes for them, and why you.',
      'Your method named and framed, so it can be remembered and repeated.',
      'Your username, name header, bio, highlights and profile photo brief rewritten around it.',
      'A message guide that every post, email and page is written from.',
    ],
    walkAway: 'A positioning document and a profile that says the same thing in every place a prospect looks.',
    // TODO: confirm current prices and what each includes
  },
  {
    id: 'content',
    name: 'Content Engine',
    short: 'Weekly Instagram and LinkedIn posts that show your ideal clients you understand their problem.',
    icon: 'pen',
    leak: 'Coaches who know their subject but post unevenly, or whose posts get likes and saves but no conversations.',
    handsOn: 'New followers who fit your ideal client and see their own problem in your posts',
    breaks: 'No new ideal clients find you, so your DMs and landing page stay empty',
    link: { label: 'Feeds into', text: 'The landing page and the DM paths. Every post ends with a next step that points to them.' },
    included: [
      'A monthly content calendar built on five content types: problem awareness, educational, client stories, personal story and viewpoint.',
      'Post ideas taken from your real work: a question a client asked on a call, a mistake you keep seeing, a change a client made.',
      // TODO: confirm weekly volume
      'Posts for Instagram and LinkedIn across carousels, reels and single posts, at a weekly volume agreed in your proposal.',
      'Every post written with a five-part structure that moves a reader from hook to a clear next step.',
      'Design in your brand colors, scheduling and publishing.',
      'A monthly review of what drew conversations.',
    ],
    walkAway: 'A content system that runs every week without you starting from a blank page.',
  },
  {
    id: 'conversations',
    name: 'DM & Conversion System',
    short: 'Personal, hand-written replies that turn a comment or DM into a booked call, without pushy selling.',
    icon: 'chat',
    leak: 'Coaches who get replies and comments but few booked calls.',
    handsOn: 'Replies and comments turned into conversations and booked calls',
    breaks: 'People engage, then never book',
    link: { label: 'Works with', text: 'Content Engine (where conversations start) and Email Nurture (where people who are not ready yet go).' },
    included: [
      'I reply to comments and DMs by hand, in your voice. No bots and no auto-messages.',
      'Qualifying questions that show who fits your offer, without interrogating anyone.',
      'A reply guide in your voice, agreed with you first, and personal follow-ups for people who go quiet.',
      'A low-pressure way to invite someone to a call.',
      'A weekly look at which conversations moved and which stalled.',
    ],
    walkAway: 'A DM process you can repeat every week: someone replies, you talk, they book a call.',
  },
  {
    id: 'email',
    name: 'Email Nurture Funnel',
    short: 'Emails that keep you in touch with people who are interested but not ready to book yet.',
    icon: 'mail',
    leak: 'Coaches whose leads arrive and then disappear, or whose email list never hears from them.',
    handsOn: 'Regular emails that keep interested leads in touch until they are ready to book',
    breaks: 'Leads arrive, then disappear',
    link: { label: 'Works with', text: 'Lead Capture & Landing Build (where every sequence starts) and the DM system (where replies lead to a call).' },
    included: [
      'A welcome and nurture sequence for each lead magnet or quiz result.',
      'Email copy in your voice, set up in your email tool.',
      'Emails that invite readers who fit your offer to book a call.',
      'A monthly review of opens, replies and bookings.',
    ],
    walkAway: 'An email sequence that keeps interested leads in touch with you until they are ready to book.',
  },
  {
    id: 'landing',
    name: 'Lead Capture & Landing Build',
    short: 'A landing page and free resource that turn a curious visitor into an email subscriber.',
    icon: 'magnet',
    leak: 'Coaches with no dedicated page to send people to, or a link in bio that points to a general page.',
    handsOn: 'A page that collects the name and email of people who are interested',
    breaks: 'Interested people have nowhere to sign up, so they scroll away',
    link: { label: 'Feeds into', text: 'Email Nurture Funnel and the booking page. Every sign-up enters the sequence.' },
    included: [
      'One lead magnet chosen for your audience: a quiz, a checklist or a short guide.',
      'A custom landing page or quiz page on your own domain, with no monthly quiz-tool fee.',
      'Email capture connected to your email tool.',
      'A thank-you page and a booking page.',
      'Tracking of sign-ups and bookings.',
    ],
    walkAway: 'A page that collects emails from interested people and leads them to book a call.',
  },
];

// How we work together: one engagement in three phases. TODO: confirm the week ranges.
export const phases = [
  {
    name: 'Foundation',
    when: 'Weeks 1 to 3',
    what: 'Positioning Sprint, lead magnet and landing page, email welcome sequence, DM reply guide',
  },
  {
    name: 'Launch',
    when: 'Weeks 3 to 6',
    what: 'Content Engine goes live on Instagram and LinkedIn, with every post pointing to the page and the DM path',
  },
  {
    name: 'Run and improve',
    when: 'Every month after',
    what: 'Weekly content, conversations, email sends, and a monthly review of conversations started and calls booked',
  },
];

export const steps = [
  { title: 'Clarity call', text: 'A free 30-minute call. We look at your offer, your audience and where you lose potential clients.' },
  { title: 'Positioning and plan', text: 'We agree on your message first, then plan the content, DMs, emails and page around it.' },
  { title: 'I build and run it', text: 'Content, conversations, emails and landing page, done for you.' },
  { title: 'Review and refine', text: 'A monthly look at conversations started, calls booked and what to change.' },
];

export const problems = [
  'Your calendar fills only when a referral happens to land.',
  'People save your posts and ask for free advice in the comments, then never book.',
  'Your method works, but it has no name, so you sound like every other coach.',
  'You are stuck in 1:1 work and cannot see how to grow without losing quality.',
  'Prospects arrive doubting coaches in general, before you have said a word.',
];

export const fit = {
  yes: [
    'You have a coaching offer that people already pay for.',
    `You can give about ${weeklyHours} hours a week to approve posts and share client stories.`,
    'You want a steady flow of qualified conversations, not only followers.',
  ],
  no: [
    'You are still deciding who you help or what you sell.',
    'You want guaranteed clients or followers by a fixed date.',
    'You want advice or training and plan to do the work yourself. My work is done for you.',
  ],
};

export const homeFaq = [
  { q: 'Is this done-for-you or consulting?', a: 'Done-for-you. I write, design, publish, build and manage. You share your expertise and approve the work.' },
  { q: 'Is any of it automated?', a: 'No. Every post, reply and email is written by a person. Nothing is automated.' },
  { q: 'Which platforms do you work on?', a: 'Instagram and LinkedIn to get you in front of ideal clients, email to stay in touch with leads, and a landing page to collect sign-ups.' },
  { q: 'Do you guarantee clients or followers?', a: 'No. I track conversations started and calls booked every month and tell you plainly what is working. Results also depend on your offer, your price and how quickly you follow up.' },
  { q: 'Do I have to be on video?', a: 'No. Carousels and single posts need no video. We start with the formats you are comfortable with.' },
  { q: 'Can I hire you for just one part?', a: 'Yes. A profile rewrite, a month of posts, a month of DM handling, an email sequence or a landing page can each be hired on its own.' },
  { q: 'How will I know it is working?', a: 'A monthly review covers conversations started, calls booked and calls that became clients.' },
  { q: 'Where are you based?', a: 'In Dhaka, Bangladesh. Calls are booked in your time zone.' },
];

export const bookFaq = [
  { q: 'Is the call really free?', a: 'Yes. No card and no deposit. You only need 30 minutes and an idea of what you sell.' },
  { q: 'Is it a sales call?', a: 'No. We spend the time on your offer and the step where interested people stop. If my system fits, I tell you how. If it does not, I say that too.' },
  { q: 'Do I need a big following?', a: 'No. A clear offer that people already pay for matters more than your follower count.' },
  { q: 'Do I have to be on video?', a: 'Not for your content. Carousels and single posts need no video.' },
  // TODO: confirm Trafft sends reschedule and cancel links in the confirmation email
  { q: 'Can I reschedule?', a: 'Yes. Your confirmation email has a link to move or cancel the call.' },
  { q: 'What happens after the call?', a: 'If we are a fit, I explain how we would work together and what it costs. You decide in your own time. Nobody chases you.' },
  { q: 'Where are you based?', a: 'In Dhaka, Bangladesh. The calendar shows every time slot in your own time zone.' },
];

export const servicesFaq = [
  { q: 'Is any of it automated?', a: 'No. Every post, reply and email is written by a person. Nothing is automated.' },
  { q: 'Do you guarantee results?', a: 'No. I do not promise followers, leads or clients. I report conversations started and calls booked each month and tell you what to change.' },
  { q: 'How much time do I need to give?', a: `About ${weeklyHours} hours a week, plus a monthly review call.` },
  { q: 'How long until I see movement?', a: 'It varies. For a new or quiet account, the first weeks go to rebuilding engagement, then I add calls to action. Conversations usually start before calls do.' },
  // TODO: confirm the hand-off point
  { q: 'Will you message people for me?', a: 'Yes, with your permission. We agree on the replies first. I handle the early messages and pass the chat to you once someone asks about working with you or booking a call.' },
  { q: 'Can you work with the tools I already use?', a: 'Yes. If you already have a Canva brand kit, an email tool or a booking link, I start from those. I only suggest a new tool when the one you have blocks a step on the path.' },
  { q: 'Can the scope change?', a: 'Yes. We look at it on the monthly review call. If you want to add something, like a second platform, we agree on the change and the price before I start.' },
  { q: 'Can I hire you for just one part?', a: 'Yes. A profile rewrite, a month of posts, a month of DM handling, an email sequence or a landing page can each be hired on its own.' },
];

export const promises = [
  { title: 'No pressure.', text: 'DMs and calls are helpful conversations, not sales pitches. Nobody is pushed.' },
  { title: 'Positioning before posting.', text: 'I do not publish a word until your message is clear.' },
  { title: 'One job per piece.', text: 'Every post, email and page moves someone one step closer to a booked call.' },
  { title: 'Plain reporting.', text: 'You get the monthly numbers and honest notes, including what did not work.' },
];

export const skills = [
  'Instagram and LinkedIn management, from planning to publishing',
  'Content creation and personal branding',
  'Email newsletters and nurture funnels',
  'Ideal-client and prospect research',
  'Funnel building: quiz pages, lead capture and landing pages on any platform',
  'Everyday marketing support: page updates, tools and setup',
];

// Work samples. Tiles without an image stay hidden. TODO: all images are placeholders, replace later
// (drop new files in /public/work/ with the same names, or change the src paths).
export const workSamples: { label: string; src?: string }[] = [
  { label: 'Instagram carousel: a problem-awareness post', src: '/work/post-03.webp' },
  { label: 'Instagram single post: a viewpoint post', src: '/work/post-02.webp' },
  { label: 'Reel cover and hook', src: '/work/post-10.webp' },
  { label: 'A lead-capture landing page built for my own brand', src: '/work/landing.webp' }, // TODO: placeholder screenshot
  { label: 'A welcome email from a nurture sequence', src: '/work/email.webp' }, // TODO: placeholder mock-up
];

// Case studies: add only confirmed results with written client permission. Section hidden while empty.
export const caseStudies: {
  title: string;
  goal: string;
  did: string;
  clientRole: string;
  result?: string; // empty = "In progress. No result is claimed yet."
  tags: string[];
}[] = [];

// Client reviews: screenshots of real Fiverr reviews, shown as images.
// Files live in public/reviews/. alt = the review text, for screen readers and SEO.
// Order matters: the home page shows the first 6.
export const reviews: { src: string; name: string; alt: string; w: number; h: number }[] = [
  {
    src: '/reviews/adamg8r.webp', name: 'adamg8r', w: 536, h: 295,
    alt: 'Fiverr review from adamg8r, United States, 5 stars: Great to work with and very simple setup to organically gain followers. Nearly doubled followers in 2 weeks - from 260 to 490. Also provided some ideas to improve quality and gain more followers. Thanks very much.',
  },
  {
    src: '/reviews/arpik2022.webp', name: 'arpik2022', w: 536, h: 310,
    alt: 'Fiverr review from arpik2022, United Kingdom, 5 stars: Bappy is a master of his trade - he increased my followers by 40% in such a short time. I could see he worked tirelessly to get results. He communicated throughout and is a Top guy - do not hesitate you will not be disappointed!',
  },
  {
    src: '/reviews/niunikky.webp', name: 'niunikky', w: 536, h: 295,
    alt: 'Fiverr review from niunikky, United Kingdom, 5 stars: He did a very good job. Our target followers are quite niched (we wanted only female followers from a particular region) and he targeted them perfectly. The account grew organically with real followers within our niche. Well done. Really impressed. Will order again.',
  },
  {
    src: '/reviews/willyandrews.webp', name: 'willyandrews', w: 536, h: 280,
    alt: "Fiverr review from willyandrews, United Kingdom, 5 stars: He's boosted our engagement and followers at a phenomenal rate. We will be returning for more services in future. Thoroughly recommend!",
  },
  {
    src: '/reviews/natalyblanco.webp', name: 'natalyblanco', w: 536, h: 280,
    alt: "Fiverr review from natalyblanco, Costa Rica, 5 stars: One of the best gigs I ever bought. I got 100% real, organic and the most important TARGETED followers. I'm very content with the result and I'm ordering again.",
  },
  {
    src: '/reviews/dlgisp500.webp', name: 'dlgisp500', w: 536, h: 270,
    alt: 'Fiverr review from dlgisp500, Australia, 5 stars: Fantastic service! The job was completed seamlessly and seller delivered exactly what was advertised. I will definitely use this again. Must try for anyone who wants to grow their following organically.',
  },
  {
    src: '/reviews/shreddedyou.webp', name: 'shreddedyou', w: 536, h: 260,
    alt: 'Fiverr review from shreddedyou, Canada, 5 stars: Amazing seller! Great work and guidance - communication is excellent and seller was very flexible in terms of changing direction etc. HIGHLY recommend',
  },
  {
    src: '/reviews/serafina1212.webp', name: 'serafina1212', w: 536, h: 260,
    alt: 'Fiverr review from serafina1212, United States, 5 stars: So happy with the service! Got a bunch of real people!! not bots or weird men on my page! Incredibly happy that I chose this seller! Thank you',
  },
  {
    src: '/reviews/gaddahcreate.webp', name: 'gaddahcreate', w: 536, h: 290,
    alt: "Fiverr review from gaddahcreate, United States, 5 stars: Great communication, which is my number one requirement when hiring online, and you went above and beyond. I would definitely hire again.",
  },
  {
    src: '/reviews/mikeguitarfulle.webp', name: 'mikeguitarfulle', w: 536, h: 250,
    alt: 'Fiverr review from mikeguitarfulle, United States, 5 stars: It was great. He responded timely and gave me advice along the way. He is one of the best I have worked with so far.',
  },
];
// Video reviews: real clients on camera. Web copies in public/testimonials/
// (originals kept in /video-source, outside the site).
export const videoReviews: { src: string; poster: string; name: string; handle?: string; length: string }[] = [
  { src: '/testimonials/sheri-vettel.mp4', poster: '/testimonials/sheri-vettel.webp', name: 'Sheri Vettel', length: '1:36' },
  { src: '/testimonials/sean-watson.mp4', poster: '/testimonials/sean-watson.webp', name: 'Sean Watson', handle: '@sean_watson_magician', length: '0:35' },
  { src: '/testimonials/tamara.mp4', poster: '/testimonials/tamara.webp', name: 'Tamara', handle: '@tamaraseerkissoon', length: '0:26' },
];

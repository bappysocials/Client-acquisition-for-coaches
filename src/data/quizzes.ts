// Lead-magnet quizzes, served at /quiz/<slug>/ (unlisted, noindex).
// Copy is the user's own (from their three quiz HTML files), with only these fixes:
// - no "DM script" / "automated" wording (all DMs and emails are hand-written)
// - "potential client" instead of "stranger"
// - first person singular ("I"), one booking label: site.cta -> /book/
// Each question lists one option per result key. Result = the key picked most often;
// on a tie, the key the visitor picked first wins (their first instinct).

export interface QuizOption {
  key: string;
  text: string;
}
export interface QuizResult {
  title: string;
  body: string;
  watch?: string; // "Watch out for" box
  fixTitle: string;
  fix: string;
  note?: string; // line under the fix box
  dmWord?: string; // "Send me <word> on Instagram"
  ctaLead: string; // line at the top of the dark call-to-action box
}
export interface Quiz {
  slug: string;
  metaTitle: string;
  description: string;
  heading: string;
  intro: string;
  questions: { q: string; options: QuizOption[] }[];
  results: Record<string, QuizResult>;
  gateHeading: string;
  gateText: string;
  gateNote: string;
  next?: { text: string; label: string; href: string };
}

const serviceLeads = {
  ctaLead: 'Want the exact breakdown for your profile?',
};

export const quizzes: Quiz[] = [
  // ------------------------------------------------------------------ 1
  {
    slug: 'client-blocker',
    metaTitle: "What's Blocking Your Next 10 Clients? | Free Quiz | bappysocials",
    description: 'A free 2-minute quiz for coaches: find where your client pipeline leaks and the one fix that matters most right now.',
    heading: "What's actually blocking your next 10 clients?",
    intro:
      "You're posting. People are watching. So why isn't the calendar filling up? Answer 5 quick questions and find out where your pipeline is leaking, and the single fix that matters most right now.",
    questions: [
      {
        q: 'When someone lands on your Instagram profile for the first time, what usually happens?',
        options: [
          { key: 'positioning', text: "They're not sure what I actually do or who it's for" },
          { key: 'content', text: "They scroll my posts but don't see one clear, consistent story" },
          { key: 'dm', text: "They might DM me, but I don't know how to keep the conversation going" },
          { key: 'nurture', text: 'They follow, then nothing happens: no email, no follow-up' },
          { key: 'capture', text: "There's no clear next step or link to actually book a call" },
        ],
      },
      {
        q: "What's the biggest leak in your current client pipeline?",
        options: [
          { key: 'positioning', text: "People don't understand my offer or why I'm different" },
          { key: 'content', text: "I'm inconsistent, with no real system behind what I post" },
          { key: 'dm', text: 'I get DMs, but conversations fizzle before a call gets booked' },
          { key: 'nurture', text: 'Leads go cold after the first contact, with no follow-up' },
          { key: 'capture', text: "I don't have a proper page to actually send people to" },
        ],
      },
      {
        q: 'If a potential client asked "what do you actually do?" right now, what would happen?',
        options: [
          { key: 'positioning', text: "I'd struggle to explain it in one clear sentence" },
          { key: 'content', text: "I'd point to my feed, but it's not telling one clear story" },
          { key: 'dm', text: 'I\'d say "DM me", but there\'s no real plan after that' },
          { key: 'nurture', text: "I have nothing that keeps us in touch after that first chat" },
          { key: 'capture', text: "I don't have a link or page ready to send" },
        ],
      },
      {
        q: 'How are you currently finding clients?',
        options: [
          { key: 'positioning', text: 'Mostly referrals, with no clear message for people who don\'t know me yet' },
          { key: 'content', text: 'I post sometimes, with no real pillars or system' },
          { key: 'dm', text: 'People DM me and I wing every single conversation' },
          { key: 'nurture', text: 'I collect leads sometimes, but never follow up again' },
          { key: 'capture', text: "I don't have a dedicated page for leads" },
        ],
      },
      {
        q: "What's really stopping you from doubling your bookings right now?",
        options: [
          { key: 'positioning', text: "Unclear positioning: people don't get why they'd pick me" },
          { key: 'content', text: 'Inconsistent content with no system behind it' },
          { key: 'dm', text: "I don't know how to move a DM to an actual booked call" },
          { key: 'nurture', text: "No email follow-up for people who aren't ready yet" },
          { key: 'capture', text: 'No proper landing page or way to collect emails' },
        ],
      },
    ],
    results: {
      positioning: {
        ...serviceLeads,
        title: 'Your biggest gap: Positioning',
        dmWord: 'POSITION',
        body: "Right now, people can watch your content, even like it, and still not be able to say in one sentence why you're the coach to book over the ten other coaches in their feed. That's not a content problem. It's a clarity problem sitting underneath everything you post.",
        fixTitle: 'The fix that matters most right now',
        fix: "Nail down one sentence: who you help, what changes for them, and why you're different. Do it before you touch another caption. Every piece of content should restate that positioning in a new way, not introduce a new one.",
        note: 'This is exactly what the Positioning Sprint is built to fix.',
      },
      content: {
        ...serviceLeads,
        title: 'Your biggest gap: Content System',
        dmWord: 'CONTENT',
        body: "Your positioning might be fine. The real leak is that your content isn't working as a system. Random ideas, inconsistent posting and no pillar rotation mean your audience never builds the pattern recognition that turns a scroller into a lead.",
        fixTitle: 'The fix that matters most right now',
        fix: "You need a repeatable pillar rotation (problem-awareness, educational, proof, personal, viewpoint) running on a real calendar, not whatever feels inspired that day.",
        note: 'This is exactly what the Content Engine is built to fix.',
      },
      dm: {
        ...serviceLeads,
        title: 'Your biggest gap: DM & Conversion',
        dmWord: 'CONVERT',
        body: "People are reaching out, so that part's working. The leak is after the DM opens: no structure, no questions about what they need, no path that actually leads to a booked call. Conversations fizzle because nothing carries them forward.",
        fixTitle: 'The fix that matters most right now',
        fix: "You need a clear, human path for every conversation: understand what they need, show them what's possible, then invite them to a call. Written in your voice, never copy-pasted, and never an open-ended \"let me know if you have questions.\"",
        note: 'This is exactly what the DM & Conversion System is built to fix.',
      },
      nurture: {
        ...serviceLeads,
        title: 'Your biggest gap: Nurture',
        dmWord: 'NURTURE',
        body: "You're getting interest, but anyone who isn't ready to buy the moment they find you just disappears. No follow-up means you're relying entirely on people being ready right now, which is the smallest slice of your actual audience.",
        fixTitle: 'The fix that matters most right now',
        fix: 'You need a regular email series that keeps the "not yet" leads warm, so they think of you when they are ready, without you chasing every single one.',
        note: 'This is exactly what the Email Nurture Funnel is built to fix.',
      },
      capture: {
        ...serviceLeads,
        title: 'Your biggest gap: Lead Capture',
        dmWord: 'CAPTURE',
        body: "Everything upstream might be working, but if there's no dedicated page to send people to, you're losing leads at the very last step, the easiest one to fix. A bio link to a generic page isn't the same as a page built to turn interest into a sign-up.",
        fixTitle: 'The fix that matters most right now',
        fix: 'You need one simple, dedicated landing page built around a single offer or lead magnet, not a link-in-bio hub with five competing options.',
        note: 'This is exactly what the Lead Capture & Landing Build is built to fix.',
      },
    },
    gateHeading: 'Where should I send your result?',
    gateText: 'Your personal breakdown, plus the one fix to prioritise first.',
    gateNote: 'No spam. Just your result and occasional emails on filling your calendar. Unsubscribe any time.',
    next: { text: 'Want to know which posts are missing?', label: 'Take the Content Strategy Quiz', href: '/quiz/content-gap/' },
  },

  // ------------------------------------------------------------------ 2
  {
    slug: 'coach-brand-type',
    metaTitle: 'What Type of Coach Brand Are You? | Free Quiz | bappysocials',
    description: 'A free 2-minute quiz for coaches: find your natural brand style and the one content pillar to lean into harder.',
    heading: 'What type of coach brand are you?',
    intro:
      'Every coach who gets noticed online has a natural brand style: a way they teach, prove and stand for something. Answer 5 quick questions to find yours, and the one content pillar you should be leaning into harder.',
    questions: [
      {
        q: 'When you post, what usually gets the best reaction?',
        options: [
          { key: 'proof', text: "Sharing a client's transformation story" },
          { key: 'strategist', text: 'Teaching a clear, step-by-step process' },
          { key: 'mentor', text: 'Opening up about your own journey' },
          { key: 'truth', text: 'Calling out a myth or wrong way of doing things' },
          { key: 'trailblazer', text: 'Sharing a bold, unapologetic opinion' },
        ],
      },
      {
        q: 'Your ideal client follows you because...',
        options: [
          { key: 'proof', text: "They've seen proof it actually works" },
          { key: 'strategist', text: 'You make complicated things simple' },
          { key: 'mentor', text: 'They feel like they already know you' },
          { key: 'truth', text: "You say what other coaches won't" },
          { key: 'trailblazer', text: 'You stand for something, clearly' },
        ],
      },
      {
        q: "If your content had a tagline, it'd be closest to:",
        options: [
          { key: 'proof', text: '"Here\'s what happened when..."' },
          { key: 'strategist', text: '"Here\'s exactly how to..."' },
          { key: 'mentor', text: '"Here\'s what I learned the hard way..."' },
          { key: 'truth', text: '"Here\'s what nobody\'s telling you..."' },
          { key: 'trailblazer', text: '"Here\'s where I stand on..."' },
        ],
      },
      {
        q: 'What comes most naturally to you as a coach?',
        options: [
          { key: 'proof', text: 'Pointing to real results with real clients' },
          { key: 'strategist', text: 'Breaking your method down step by step' },
          { key: 'mentor', text: 'Being vulnerable about your own story' },
          { key: 'truth', text: 'Naming the wrong paths people take' },
          { key: 'trailblazer', text: 'Taking a stance, even an unpopular one' },
        ],
      },
      {
        q: 'What do people usually say about your content?',
        options: [
          { key: 'proof', text: '"This actually worked for me"' },
          { key: 'strategist', text: '"This finally made sense"' },
          { key: 'mentor', text: '"I feel like I know you"' },
          { key: 'truth', text: '"I never thought about it that way"' },
          { key: 'trailblazer', text: '"Finally, someone said it"' },
        ],
      },
    ],
    results: {
      proof: {
        title: "You're The Proof-Bringer",
        dmWord: 'PROOF',
        ctaLead: "Tag a coach friend who's a Proof-Bringer too.",
        body: "You build trust through evidence, not just claims. Your audience believes you because you show them it works for people just like them, not because you told them to believe it.",
        watch: "Without a steady stream of fresh wins to show, this brand can run dry fast. If you're not actively collecting testimonials and results right now, that's the first thing to fix.",
        fixTitle: 'Lean into this',
        fix: 'Lean harder into Client Storytelling: one full before → turning point → after story a week, not just quote screenshots.',
      },
      strategist: {
        title: "You're The Strategist",
        dmWord: 'SYSTEM',
        ctaLead: "Tag a coach friend who's a Strategist too.",
        body: 'You build trust by making the complicated simple. Your audience follows you because every post hands them something they can actually use: not just inspiration, a real step forward.',
        watch: 'Teaching too generously without ever naming the gap your paid offer fills can train your audience to expect everything for free.',
        fixTitle: 'Lean into this',
        fix: 'Lean harder into Educational content, but always pair it with one honest line about where DIY hits its ceiling.',
      },
      mentor: {
        title: "You're The Mentor",
        dmWord: 'JOURNEY',
        ctaLead: "Tag a coach friend who's a Mentor too.",
        body: "You build trust through connection. People don't just want your expertise, they want to feel like they know the person behind it, and that's exactly what you give them.",
        watch: 'Connection without enough proof or clear teaching can make you likeable without making you "bookable". Warmth has to be backed by results too.',
        fixTitle: 'Lean into this',
        fix: 'Lean harder into Personal Storytelling, but pair it weekly with at least one Client Story so warmth and proof reinforce each other.',
      },
      truth: {
        title: "You're The Truth-Teller",
        dmWord: 'TRUTH',
        ctaLead: "Tag a coach friend who's a Truth-Teller too.",
        body: "You build trust by naming what everyone else dances around. Your audience follows you because you'll say the uncomfortable thing that actually helps them, instead of the safe thing everyone else says.",
        watch: 'If every post is a callout, it can start to read as negative rather than sharp. Balance "here\'s what\'s wrong" with "here\'s what\'s possible instead".',
        fixTitle: 'Lean into this',
        fix: 'Lean harder into Problem Awareness content (symptom + path), and make sure every callout ends with a clear next step, not just a complaint.',
      },
      trailblazer: {
        title: "You're The Trailblazer",
        dmWord: 'STANCE',
        ctaLead: "Tag a coach friend who's a Trailblazer too.",
        body: 'You build trust through conviction. People remember you not because you taught them the most, but because you stood for something clearly in a niche full of people trying to please everyone.',
        watch: 'A strong opinion with no proof behind it reads as noise, not authority. Your stance needs receipts.',
        fixTitle: 'Lean into this',
        fix: 'Lean harder into Viewpoint content, but back every strong opinion with one piece of evidence: a result, a story or a clear example.',
      },
    },
    gateHeading: 'Where should I send your result?',
    gateText: 'Your brand type, plus the content pillar to lean into.',
    gateNote: 'No spam. Just your result and occasional emails on building a coaching brand. Unsubscribe any time.',
    next: { text: 'Want the full picture of your content gaps?', label: 'Take the Content Strategy Quiz', href: '/quiz/content-gap/' },
  },

  // ------------------------------------------------------------------ 3
  {
    slug: 'content-gap',
    metaTitle: "What's Missing From Your Content Strategy? | Free Quiz | bappysocials",
    description: 'A free 2-minute quiz for coaches: find which type of content is holding your bookings back, plus one quick tip to fix it.',
    heading: "What's missing from your content strategy?",
    intro: 'Answer 5 quick questions and find out which type of content is holding your bookings back.',
    questions: [
      {
        q: 'How do people usually react to your posts?',
        options: [
          { key: 'A', text: "They like it, but never comment or DM. They don't feel personally called out" },
          { key: 'B', text: 'They say "so helpful!" but never ask about working with me' },
          { key: 'C', text: 'They engage, but rarely mention wanting a result like someone else got' },
          { key: 'D', text: 'They know what I do, but not really who I am' },
          { key: 'E', text: 'They see me as safe and agreeable, but not a strong voice in my space' },
        ],
      },
      {
        q: "When you write a caption, what's usually missing?",
        options: [
          { key: 'A', text: "Naming the exact struggle they're feeling right now" },
          { key: 'B', text: 'A clear, simple, actionable takeaway' },
          { key: 'C', text: 'Proof that this actually works for real people' },
          { key: 'D', text: 'Any part of my own story or journey' },
          { key: 'E', text: 'A stance or opinion, even a small one' },
        ],
      },
      {
        q: "If a potential client scrolled your last 10 posts, they'd probably think:",
        options: [
          { key: 'A', text: "Good tips, but I'm not sure this is about ME specifically" },
          { key: 'B', text: 'She seems nice and inspiring, but what does she actually teach?' },
          { key: 'C', text: 'She seems knowledgeable, but does this actually work?' },
          { key: 'D', text: "She's professional, but I don't know her as a person" },
          { key: 'E', text: "She's fine, but forgettable" },
        ],
      },
      {
        q: "What's the hardest type of post for you to write?",
        options: [
          { key: 'A', text: 'Calling out a specific problem my audience has, without sounding negative' },
          { key: 'B', text: 'Turning my expertise into one simple, teachable takeaway' },
          { key: 'C', text: 'Sharing a client win without it feeling like bragging' },
          { key: 'D', text: 'Being vulnerable or personal in my content' },
          { key: 'E', text: 'Sharing an opinion that could ruffle feathers' },
        ],
      },
      {
        q: 'What do you wish your content did more of?',
        options: [
          { key: 'A', text: 'Make people feel truly "seen" and understood' },
          { key: 'B', text: "Give people something so useful they can't help but save it" },
          { key: 'C', text: 'Build trust fast, even with a cold audience' },
          { key: 'D', text: 'Help people connect with ME, not just my expertise' },
          { key: 'E', text: 'Make me stand out instead of blending in' },
        ],
      },
    ],
    results: {
      A: {
        title: "You're missing Problem Awareness content",
        ctaLead: 'Want a full content system built around this gap, across Instagram, LinkedIn and email?',
        body: "Your content is likely informative or inspiring, but it isn't naming the specific gap your audience feels in their daily life. Without that, people admire your posts without ever feeling the urgency to act.",
        fixTitle: 'Try this',
        fix: 'Name one exact symptom your ideal client feels this week. Not a general theme: the specific version of it.',
      },
      B: {
        title: "You're missing sharper Educational content",
        ctaLead: 'Want a full content system built around this gap, across Instagram, LinkedIn and email?',
        body: 'You may already be posting tips, but if they\'re broad or generic, your audience files you as an "info library" rather than an expert worth paying. Educational content needs to hand over a real, tangible micro-win, not just information.',
        fixTitle: 'Try this',
        fix: 'Give ONE tiny, specific win someone can use in the next 24 hours, not a whole framework.',
      },
      C: {
        title: "You're missing Client Storytelling",
        ctaLead: 'Want a full content system built around this gap, across Instagram, LinkedIn and email?',
        body: "People don't just need to believe you're skilled. They need to believe it will work for someone like them. Without visible proof, even great expertise can feel theoretical to a cold audience.",
        fixTitle: 'Try this',
        fix: 'Tell one small client win as a full before → turning point → after story, not just a quote or screenshot.',
      },
      D: {
        title: "You're missing Personal Storytelling",
        ctaLead: 'Want a full content system built around this gap, across Instagram, LinkedIn and email?',
        body: "Your audience may respect your expertise but not yet feel connected to YOU. This is often why people follow for a while before ever reaching out: they don't yet feel like they know who they'd be working with.",
        fixTitle: 'Try this',
        fix: 'Share one real moment from your own journey: a struggle, a lesson, or a belief you had to unlearn.',
      },
      E: {
        title: "You're missing Viewpoint content",
        ctaLead: 'Want a full content system built around this gap, across Instagram, LinkedIn and email?',
        body: 'If your content always feels safe and agreeable, you may be blending in with everyone else in your niche. A clear stance is often what makes someone remember you specifically, instead of just "a nice coach".',
        fixTitle: 'Try this',
        fix: 'Share one belief you hold that goes against common advice in your space, and say why.',
      },
    },
    gateHeading: 'Your result is ready',
    gateText: "Enter your email to see which content type you're missing, plus one quick tip to fix it.",
    gateNote: 'No spam. Unsubscribe any time.',
    next: { text: 'Curious what your brand style is?', label: 'Take the Coach Brand Quiz', href: '/quiz/coach-brand-type/' },
  },
];

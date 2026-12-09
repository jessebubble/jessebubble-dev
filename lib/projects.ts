export type StackLayer = {
  layer: 'framework' | 'server' | 'api' | 'data' | 'runtime';
  value: string;
};

// A call worth explaining to another engineer: what the code does, and why
export type Decision = {
  title: string;
  body: string;
};

// A show or stream, with a silent loop from it (the poster stands in for
// anyone who prefers reduced motion)
export type Media = {
  title: string;
  kind: string;
  body: string;
  video: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  links: { label: string; url: string }[];
};

// A photograph from the room the platform served, shown with the scope of
// work. position is the CSS object-position for the 4:3 crop.
export type Photo = {
  src: string;
  alt: string;
  caption: string;
  position: string;
};

// What I built, split by who each part serves
export type BuiltGroup = {
  label: string;
  items: string[];
};

export type Project = {
  title: string;
  role: string;
  engagement: string;
  client: string;
  timeline: string;
  tag: string;
  // The homepage row's right-hand side: how I was involved, and when
  byline: string;
  context: string[];
  // One line above the list, for a number or a fact that frames it
  builtLead?: string;
  built: string[] | BuiltGroup[];
  photo?: Photo;
  media?: Media[];
  decisions?: Decision[];
  summary: string;
  surfaces: string[];
  layers: StackLayer[];
  design: string;
  live: string | null;
  repo: string | null;
  slug: string;
};

export const PROJECTS: Project[] = [
  {
    title: 'DEVSA',
    role: 'Founder & Executive Director',
    engagement: 'Nonprofit',
    client: 'DEVSA (founder)',
    timeline: 'Mar 2024 – present',
    photo: {
      src: '/work/devsa/community.webp',
      alt: 'The San Antonio tech community gathered at a DEVSA event',
      caption: 'A DEVSA room. The platform exists to make rooms like this easy to find.',
      position: '50% 50%',
    },
    context: [
      'DEVSA started as a Discord server in September 2023 and became a 501(c)(3) six months later. It doesn’t replace San Antonio’s tech groups; it connects them, with one shared calendar and one public directory.',
      'I founded DEVSA and built the platform that runs it. Beyond the calendar and directory, DEVSA leads four conferences (The Model, Access Granted, PySanAntonio, and More Human Than Human) and partner pop-ups like Zero to Agent with Vercel. For SA Startup + Tech Week 2026, DEVSA ran the tech track, activated 13 events, held the Give-a-LOT computer donation drive with learnOPENtech, and put 7 speakers on the main stage at Texas Public Radio. It also ran the tech community track at Tech Day 2024.',
      'In 2026 DEVSA went on air. DEVSA TV puts the community on the city’s public access channel twice a week, and DEVSA FM is a lofi livestream of San Antonio at night that anyone can add a scene to.',
    ],
    builtLead:
      'The calendar has listed 600+ events since 2024. In 2026 I moved it off Luma onto DEVSA’s own platform.',
    built: [
      {
        label: 'For organizers',
        items: [
          'An admin where each group runs its own events, listing, RSVPs, and speakers, with every change logged and deletes restorable',
          'Check-in at the door that survives venue wifi, reused from the Tech Week platform',
        ],
      },
      {
        label: 'For people looking for a room',
        items: [
          'One calendar for every group’s events, with RSVPs, a waitlist, and a reminder the day before',
          'Give a Talk: every open call for speakers in one place, plus an open pool DEVSA matches to the right group',
        ],
      },
      {
        label: 'For other sites and builders',
        items: [
          'RSS, JSON (with a published schema), and iCalendar feeds, an embeddable calendar, and the open-source repo, open to contributors',
        ],
      },
      {
        label: 'Between events',
        items: [
          'A Monday Discord digest, weekday prompts, and a newsletter written from the admin',
          'A page for each conference, for DEVSA TV and FM, and localhost, built on the city’s open data',
        ],
      },
    ],
    media: [
      {
        title: 'DEVSA TV',
        kind: 'Public access TV · TVSA',
        body: 'A show on TVSA, San Antonio’s public access channel, approved in October 2026 and on air since December 3: Wednesdays at 11:30 AM and Thursdays at 7:30 PM on Spectrum 20, Grande 19, and AT&T 99, then on YouTube. I co-host it with Zaquariah Holland. Each episode pairs a community spotlight with a featured talk; the first spotlights RowdyHacks, ACM UTSA’s 400-student hackathon, and features Patrick Robinson of Lean TECHniques on software factories.',
        video: '/work/devsa/tv-episode-1.mp4',
        poster: '/work/devsa/tv-episode-1.webp',
        alt: 'A silent loop from DEVSA TV episode 1, the holiday edition',
        width: 1280,
        height: 720,
        links: [
          { label: 'Watch episode 1', url: 'https://www.youtube.com/watch?v=wIlKIybbDVQ' },
          { label: 'DEVSA TV', url: 'https://www.devsa.community/tv' },
        ],
      },
      {
        title: 'DEVSA FM',
        kind: 'Livestream · open source',
        body: 'A lofi livestream of downtown San Antonio at night, drawn in ASCII characters, with Tejano lofi under it. Every scene is one small HTML file that paints the place in grays and turns each gray into a character. The scene repo is open source under MIT, and a scene that lands in a pull request can air with its author’s name on it.',
        video: '/work/devsa/fm-night-bus.mp4',
        poster: '/work/devsa/fm-night-bus.jpg',
        alt: 'DEVSA FM’s night bus rolling past Mission San José, drawn in ASCII',
        width: 1280,
        height: 640,
        links: [
          { label: 'Watch live', url: 'https://www.youtube.com/@devsatx/live' },
          { label: 'Build a scene', url: 'https://github.com/devsanantonio/devsa-fm' },
        ],
      },
    ],
    decisions: [
      {
        title: 'No stored keys',
        body: 'The server reaches Firebase with short-lived Google credentials exchanged for Vercel’s OIDC token. No service-account key exists, so there is none to leak, rotate, or hand to a contributor.',
      },
      {
        title: 'One source of truth',
        body: 'Groups, partners, and events live in Firestore and nothing shadows them. A static “fallback” list once kept rendering a partner an admin had deleted, because every page read the list and none read the database. I removed it and wrote the lesson into the repo: a fallback that’s always consulted is a second source of truth, and it will drift.',
      },
      {
        title: 'A contract test where others depend on it',
        body: 'Other sites build on the calendar feed, so the feed is the part with a vitest contract test. Elsewhere the production build is the gate, and the README tells contributors so.',
      },
      {
        title: 'Roles that can’t escalate',
        body: 'The access-request portal can only ever grant the organizer role. Admins are made by hand, and the site’s owner is protected in code, so no one can remove or demote them.',
      },
      {
        title: 'Readable by agents',
        body: 'A request that asks for Markdown gets the page as Markdown, handled in the proxy, and the site publishes llms.txt. AI assistants describe DEVSA from DEVSA’s own words.',
      },
    ],
    tag: 'Nonprofit & Platform',
    byline: 'Founder · since 2024',
    summary:
      'Community infrastructure for San Antonio’s learners and builders: 30 tech groups, 16 partners including Geekdom, Tech Bloc, UTSA, and the PyTexas Foundation, four conferences a year, and a show on public access TV.',
    surfaces: [
      'community site',
      'organizer admin',
      'RSS, JSON, and iCalendar feeds',
      'embeddable calendar',
      'Discord digest and prompts',
      'DEVSA TV and FM pages',
      'per-page OG images',
      'Markdown for AI agents',
    ],
    layers: [
      { layer: 'framework', value: 'Next.js 16 App Router · React 19 · a branded sub-site for each conference' },
      { layer: 'server', value: 'Firebase Auth with Google or an emailed link · organizer and admin roles, owner protected · proxy redirecting the legacy domain and serving Markdown to agents' },
      { layer: 'api', value: 'Calendar feeds with a vitest contract test · RSVP and donation routes · Stripe webhook' },
      { layer: 'data', value: 'Firestore, reached keylessly through Vercel OIDC · Vercel Blob · sanitize-html on admin rich text' },
      { layer: 'runtime', value: 'Vercel crons: Monday Discord digest, weekday Discord prompts, day-before RSVP reminders · BotID on public forms' },
    ],
    design:
      'DEVSA is a bridge, so the design is mostly structure. The tokens define a page shell and its gutters rather than a palette, and the community’s own events bring the color. Each conference (PySA, Access Granted, The Model, More Human) gets its own sub-brand on the same frame. Geist and the full Geist Pixel family keep it legible to the people it’s for: builders.',
    live: 'https://devsa.community',
    repo: 'https://github.com/devsanantonio/next-devsa',
    slug: 'devsa',
  },
  {
    title: 'San Antonio Startup + Tech Week',
    role: 'Lead Engineer & Designer',
    engagement: 'Freelance',
    client: 'Geekdom',
    timeline: '2026',
    photo: {
      src: '/work/next-sasw/panel.jpg',
      alt: 'A panel on the Geekdom stage at the Rand, beside a screen reading San Antonio Startup + Tech Week, Plug in.',
      caption: 'A panel at Startup + Tech Week 2026, with one of the branded room screens beside the stage.',
      position: '50% 40%',
    },
    context: [
      'Startup + Tech Week is Geekdom’s citywide conference, and Geekdom needed one platform for everyone involved: the public registering, speakers and sponsors applying, and the staff running the week. As a freelancer, I designed the event’s visual assets and built the platform, from the public site to the staff admin and the branded screens in each room.',
      'The same year, DEVSA ran the week’s tech track, so I was on both sides of it: building the platform for Geekdom, and organizing a track of the week.',
    ],
    built: [
      'Public site with registration, speaker, sponsor, and host forms, validated and bot-protected, each with a branded confirmation email',
      'Staff admin with Geekdom-only sign-in, a speaker review workflow, and content management for sessions, speakers, sponsors, and partners',
      'One-tap check-in on event days that survives venue wifi dropping',
      'Custom branded screens for the in-room TVs',
      'The event’s visual assets and front-end design system',
    ],
    decisions: [
      {
        title: 'Check-in that’s safe to repeat',
        body: 'Venue wifi drops. Failed check-ins wait in a queue and replay when the network returns, and every operation is safe to send twice: check-ins are keyed on the day, and walk-ins carry a client ID the server matches, so a retry that already landed changes nothing.',
      },
      {
        title: 'The right fix for the week before an event',
        body: 'A service worker would also survive a reload, but it brings its own caching failures. The queue covers the failure that actually happens, wifi flaking while the door device sits on one page, and the code says plainly what it doesn’t cover.',
      },
      {
        title: 'The proxy isn’t the lock',
        body: 'The proxy keeps signed-out visitors out of /admin, but every server action and route verifies the session again. One missed matcher can’t open the admin.',
      },
      {
        title: 'Written for the next owner',
        body: 'A handoff guide covers accounts, hosting, environment variables, and day-to-day running, and the build warns when the sponsor report PDF has fallen out of date with its data.',
      },
    ],
    tag: 'Conference Platform',
    byline: 'Freelance · 2026',
    summary:
      'The public site and staff portal for the 11th San Antonio Startup + Tech Week, built for Geekdom: five days and five tracks, Sept 28 – Oct 2, 2026.',
    surfaces: [
      'public site',
      'staff admin',
      'branded TV screens',
      '.ics calendar',
      'branded email',
      'OG images',
      'sitemap + llms.txt',
    ],
    layers: [
      { layer: 'framework', value: 'Next.js 16 App Router · React 19 server components' },
      { layer: 'server', value: 'Admin SDK session cookies · Geekdom-only sign-in · proxy guarding /admin, with every route checking again' },
      { layer: 'api', value: 'Route handlers for registration and sponsor + host intake · server actions for check-in · zod + BotID on every public form' },
      { layer: 'data', value: 'Firestore · Vercel Blob for images · Firebase Storage for video' },
      { layer: 'runtime', value: 'Vercel · 5-minute revalidation carries admin edits across the site · weekly registration digest cron' },
    ],
    design:
      'I designed the visual assets around one premise: five tracks, one current. Each track is a circuit with its own color, and every circuit runs on the same system of black, white, and one magenta, with a darker magenta ink wherever text has to meet contrast. The bolt in the hero isn’t a picture of electricity. A WebGL shader runs a current through it toward the cursor, and it settles into a still mark for anyone who asks for less motion.',
    live: 'https://www.sasw.co',
    repo: 'https://github.com/sasw-geekdom/next-sasw',
    slug: 'next-sasw',
  },
  {
    title: 'Geekdom',
    role: 'Lead Engineer',
    engagement: 'Freelance',
    client: 'Geekdom',
    timeline: 'Aug 2026 – present',
    photo: {
      src: '/work/next-geekdom/the-floor.jpg',
      alt: 'Two people talking by the windows at Geekdom, coffee in hand',
      caption: 'At Geekdom. The membership the platform runs is about who’s in the room.',
      position: '50% 50%',
    },
    context: [
      'Geekdom has been San Antonio’s home for founders since 2011. In fall 2026 it stopped being a coworking space and became a members’ club, and it needed a platform for the change: a site that tells the story, an application anyone can fill in, a portal for members, and an admin where staff run the membership.',
      'After Startup + Tech Week, Geekdom brought me back as a freelancer to build it. The club’s existing members came over from Airtable through an import that can be run again safely as records change.',
    ],
    built: [
      'Public site for the club, with Field Notes and redirects from the coworking-era site',
      'An apply-first membership flow: application, staff review, an invitation with a Stripe Checkout link, and a welcome',
      'Member portal with passwordless sign-in, a directory with introductions, profiles, resources, and room booking',
      'Staff admin: an application queue with decision emails, a member roster with Stripe billing, and every automated email editable, with a record of each send',
      'Terms of Membership that management publishes from the admin, and daily payment, room, and comp reminders',
    ],
    decisions: [
      {
        title: 'The webhook is the source of truth',
        body: 'A member record is created when Stripe’s webhook confirms the checkout, not when the browser lands on a success page that can be closed or faked. The webhook acts only on the club’s own billing, because the Stripe account is shared with another business.',
      },
      {
        title: 'Approve twice, send once',
        body: 'Approving an application mints one Checkout session and one invitation. A second click doesn’t send the applicant a second payment link.',
      },
      {
        title: 'The database prevents double booking',
        body: 'A room booking writes one document per time slot inside a transaction, using create(), which fails if the slot is taken. Two members can’t book the same room at once, whatever the interface shows them.',
      },
      {
        title: 'A trade-off, made on purpose',
        body: 'The sign-in form first answered “check your inbox” for everyone, so it couldn’t reveal who is a member, and non-members waited for a link that never came. Now it tells them, and lookups are capped per IP: enough to retry your own addresses, useless for testing a list.',
      },
      {
        title: 'Preview mode can’t reach the real site',
        body: 'The review deployment runs on sample data. It switches off by domain rather than by environment variable, so a forgotten flag can’t put invented events on geekdom.com.',
      },
    ],
    tag: 'Membership Platform',
    byline: 'Freelance · since 2026',
    summary:
      'The site, membership flow, member portal, and staff admin for Geekdom as it became a members’ club for San Antonio’s founders and builders.',
    surfaces: [
      'public site',
      'application flow',
      'member portal',
      'room booking',
      'staff admin',
      'branded email',
      'sitemap + llms.txt',
    ],
    layers: [
      { layer: 'framework', value: 'Next.js 16 App Router · React 19 · server actions for portal and admin writes' },
      { layer: 'server', value: 'Admin SDK session cookies · passwordless email sign-in · Geekdom-workspace staff' },
      { layer: 'api', value: 'Application and inquiry routes behind zod + BotID · Stripe and Resend webhooks · CSV export safe from formula injection' },
      { layer: 'data', value: 'Firestore through the Admin SDK only · Vercel Blob and Firebase Storage · Airtable import' },
      { layer: 'runtime', value: 'Vercel · daily crons for payment, room, and comp reminders' },
    ],
    design:
      'Geekdom’s argument is that the advantage was always the person sitting next to you, so the site leads with “Make people your unfair advantage” and treats the third floor as the evidence. The palette is bone, graphite, concrete, and a clay accent, with Geekdom’s red kept for the crown.',
    live: 'https://www.geekdom.com',
    repo: null,
    slug: 'next-geekdom',
  },
  {
    title: 'Alamo Ventures',
    role: 'Lead Engineer',
    engagement: 'Contract via 434 MEDIA',
    client: 'Alamo Ventures, via 434 MEDIA',
    timeline: '2026',
    photo: {
      src: '/work/next-angels/network.jpg',
      alt: 'People from the Alamo Angels network on a downtown rooftop, with the Tower Life Building behind them',
      caption: 'The Alamo Angels network downtown, with the Tower Life Building behind them.',
      position: '50% 62%',
    },
    context: [
      'Alamo Ventures was formerly Alamo Angels. The member portal began as a front-end prototype running on mock data and grew into a production app with real authentication, a Firestore database, Stripe billing, and an automated news pipeline.',
      'The founders’ side came next. Deal Flow turns a founder’s application into an active deal in the member dealroom, and it’s being built into the same app, phase by phase, each merged with the founder’s approval.',
    ],
    built: [
      'Invite-only member portal with admin and member roles',
      'Deal room and portfolio views for members',
      'Stripe dues by membership tier, with autopay, invoices, and renewal reminders',
      'An AI news pipeline: Claude curates coverage of portfolio companies for a weekly member digest',
      'Deal Flow: founder applications, a review board for the deal team, a daily note on what needs attention, and a retention job',
      'A demo account for prospective members, on invented data',
    ],
    decisions: [
      {
        title: 'Intake ships switched off',
        body: 'The public application form stays closed until a flag opens it, so merging the code can’t open a public endpoint that sends email before bot protection and the team are ready. The public path can create an application and nothing else: it can’t read anything back.',
      },
      {
        title: 'Every Stripe event, once',
        body: 'Stripe delivers events at least once. Each one is claimed by its ID with create() before any work. A duplicate is acknowledged and skipped, and one still in progress gets a non-2xx so Stripe retries later instead of running it twice at once.',
      },
      {
        title: 'Sign-in doesn’t reveal the roster',
        body: 'Sign-in links and password resets answer the same way for strangers and members, with throttles, and they come from Alamo Ventures rather than a Google address. A reset that looks like phishing teaches members to ignore the real one.',
      },
      {
        title: 'A demo that can’t leak',
        body: 'Prospects see the portal through a demo account whose holdings, people, and headlines are all invented. It never reads or writes Firestore, so no prospect sees a real member’s portfolio.',
      },
      {
        title: 'Caps on what the AI drafts',
        body: 'The news pipeline caps drafts per story and per company against what’s already pending. One company in a news cycle once had 31 drafts waiting; now it can’t crowd out everyone else.',
      },
    ],
    tag: 'Investor Portal',
    byline: 'Contract · 2026',
    summary:
      "Member portal and deal room for Alamo Ventures, San Antonio's angel investor network: 140+ accredited investors and $7M+ deployed across 50+ startups.",
    surfaces: [
      'member portal',
      'deal room',
      'admin console',
      'dues + billing',
      'AI news feed',
      'weekly digest email',
      'founder applications',
    ],
    layers: [
      { layer: 'framework', value: 'Next.js 16 App Router · React 19 · server actions for every write' },
      { layer: 'server', value: 'Firebase session cookies · invite-only allowlist · admin and member roles · a read-only demo session' },
      { layer: 'api', value: 'Stripe routes for subscriptions, autopay, invoices, and an idempotent webhook · cron endpoints behind a shared secret' },
      { layer: 'data', value: 'Dedicated Firestore database, server-only (client rules deny everything) · Vercel Blob · signed links for pitch decks' },
      { layer: 'runtime', value: 'Vercel crons: daily news curation with Claude Haiku, weekly member digest, renewal reminders, the Deal Flow note and retention' },
    ],
    design:
      'Members come to check on something: a deal, their dues, the week’s news. So the portal is built from a few primitives (deals, portfolio, members, dues, news), and the twelve panels of operations stay behind the admin console until someone has a reason to care. One blue, taken from the star in the logo and tuned to 7:1 contrast, carries the brand. On mobile the header becomes a bottom tab bar, and the active tab slides instead of jumping.',
    live: 'https://member.alamoventures.vc',
    repo: null,
    slug: 'next-angels',
  },
  {
    title: '434 MEDIA',
    role: 'Software Engineer',
    engagement: 'Contract',
    client: '434 MEDIA',
    timeline: 'Jan 2025 – 2026',
    context: [
      '434 MEDIA is a San Antonio media agency. Under contract from January 2025, I built the internal operating system the team runs on every day, alongside the agency’s public site.',
      'The same contract covered client work, including the member portal for Alamo Ventures and the platform for San Antonio Tech Day.',
    ],
    built: [
      'CRM with a pipeline and a Customer 360 view',
      'AI prospecting: plain-English requests become Apollo searches, within per-user credit budgets',
      'Outreach sequences and a blog CMS',
      'Nine scheduled jobs syncing GA4, Instagram, and Mailchimp',
      'A bilingual English/Spanish page for the agency’s SDOH work',
    ],
    decisions: [
      {
        title: 'The model fills in a form, not a query',
        body: 'Prospecting requests go through an AI SDK tool call whose output is a zod-validated set of Apollo filters, so the model can only ask for searches the API understands.',
      },
      {
        title: 'Budgets before paid calls',
        body: 'Every Apollo search is checked against per-user daily and monthly credit caps first, sized to the plan with a buffer held back for enrichment. One afternoon of prompting can’t burn the month’s credits.',
      },
    ],
    tag: 'Agency Platform',
    byline: 'Contract · 2025 – 26',
    summary:
      "The agency's go-to-market systems (CRM, AI prospecting, outreach, and the scheduled jobs that keep analytics and email lists in sync), alongside its public site.",
    surfaces: [
      'agency site',
      'CRM + pipeline',
      'Apollo prospecting',
      'outreach sequences',
      'blog CMS',
      'client newsletter signups',
      'bilingual SDOH page',
    ],
    layers: [
      { layer: 'framework', value: 'Next.js 16 App Router · React 19 · a [lang] route serving the SDOH page in English and Spanish' },
      { layer: 'server', value: 'HMAC-signed session cookies · four roles, from super admin to intern' },
      { layer: 'api', value: '23 route groups, including webhooks, Meta Conversions API, Instagram, Mailchimp, search, and OG images' },
      { layer: 'data', value: 'Firestore through the Admin SDK, one module per domain · Vercel Blob' },
      { layer: 'runtime', value: 'Vercel AI Gateway · nine crons: GA4 and Instagram snapshots, Mailchimp sync, outreach every minute, feed publishing every 15 minutes' },
    ],
    design:
      'An agency site has to hold other people’s color, so this one has none of its own. The only tokens are a neutral scale, and the client work supplies everything else. Personality lives in the type instead: two custom display faces and headlines that scramble before they settle. Behind the login, every internal tool is built from the same small kit of drawers, kanban boards, and stat cards, so the team learns the interface once.',
    live: 'https://434media.com',
    repo: 'https://github.com/434media/next-434media',
    slug: 'next-434media',
  },
  {
    title: 'San Antonio Tech Day',
    role: 'Software Engineer',
    engagement: 'Contract via 434 MEDIA',
    client: 'San Antonio Tech Day, via 434 MEDIA',
    timeline: '2026',
    photo: {
      src: '/work/techday/stage.jpg',
      alt: 'A speaker at the podium under a giant screen reading Tech Day 2026, with the crowd in the foreground',
      caption: 'The main stage at Tech Day 2026, April 21 at the Boeing Center at Tech Port.',
      position: '50% 40%',
    },
    context: [
      'DEVSA ran the tech community track at Tech Day 2024. In 2026, under contract with 434 MEDIA, I built the event’s platform: the event site, the admin portal the team ran it from, the pitch pipeline from submission through semifinals and finals, and live public voting.',
    ],
    built: [
      'Event site with registration and calls for speakers and pitches',
      'Admin portal with permissions for registrations, speakers, sponsors, and the schedule',
      'Pitch pipeline with semifinal judging and email at each stage',
      'Live public voting for the Tech Fuel finals',
      'Site copy that keeps a version history for every edit',
      'An interactive lanyard badge for the speaker and pitch calls',
    ],
    tag: 'Event Platform',
    byline: 'Contract · 2026',
    summary:
      "Digital infrastructure for San Antonio's largest non-dilutive pitch competition: Tech Fuel, with $100K on the line.",
    surfaces: [
      'event site',
      'admin portal',
      'pitch pipeline',
      'live public voting',
      'stage-by-stage email',
      'versioned site copy',
    ],
    layers: [
      { layer: 'framework', value: 'Next.js 16 App Router · React 19 · Three.js through React Three Fiber' },
      { layer: 'server', value: 'Role-based admin auth · Firebase Admin SDK' },
      { layer: 'api', value: 'Admin content and data routes · a public vote endpoint · notification routes for each pitch stage' },
      { layer: 'data', value: 'Firestore, with a version history entry for every copy edit · Vercel Blob' },
      { layer: 'runtime', value: 'Vercel · BotID on public forms · Resend for transactional email' },
    ],
    design:
      'The design system is called “Invented Here,” and it stays spare so the inventions can show: off-white, near-black, and a single Tech Bloc red, all defined in OKLCH. The calls to action aren’t buttons. They’re a conference lanyard you can grab and spin, with the speaker and pitch calls on either side of the badge.',
    live: 'https://www.sanantoniotechday.com',
    repo: 'https://github.com/434media/techday',
    slug: 'techday',
  },
];

// Hovering a project link swaps the pointer for that project's mark
// (classes in globals.css serve a sharper 2x image on high-density screens)
export function logoCursor(slug: string) {
  return `logo-cursor-${slug}`;
}

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

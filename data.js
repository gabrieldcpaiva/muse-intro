/* ==========================================================================
   Meta Muse Beginner's Guide — Verified Data & Source Map
   Last verified: December 4, 2026
   ========================================================================== */

window.MUSE_DATA = {
  lastVerified: 'December 4, 2026',

  sources: {
    S1: {
      id: 'S1',
      title: "Introducing Muse: The World's First Personal AI Agent Built for Everyone",
      publisher: 'Meta Newsroom',
      date: 'Sept 8, 2026 (updated Nov 10, 2026)',
      url: 'https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/',
      type: 'Primary (Meta)'
    },
    S2: {
      id: 'S2',
      title: "Muse: Meta's personal AI agent, features & capabilities",
      publisher: 'Meta AI',
      date: 'Checked Dec 3, 2026',
      url: 'https://ai.meta.com/muse/',
      type: 'Primary (Meta)'
    },
    S3: {
      id: 'S3',
      title: 'How to get started with Muse',
      publisher: 'Meta Help Center',
      date: 'Nov 25, 2026',
      url: 'https://www.meta.com/help/superintelligence/1331373868832401/',
      type: 'Primary (Meta)'
    },
    S4: {
      id: 'S4',
      title: 'How Muse handles your privacy, safety and security',
      publisher: 'Meta Help Center',
      date: 'Nov 24, 2026',
      url: 'https://www.meta.com/help/superintelligence/1047255454427887/',
      type: 'Primary (Meta)'
    },
    S5: {
      id: 'S5',
      title: 'Introducing Muse in the UK: A Personal AI Agent You Control',
      publisher: 'Meta Newsroom',
      date: 'Nov 23–24, 2026',
      url: 'https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/',
      type: 'Primary (Meta)'
    },
    S6: {
      id: 'S6',
      title: 'Presentamos Muse (Mexico launch update)',
      publisher: 'Meta Newsroom LTAM',
      date: 'Nov 5–6, 2026',
      url: 'https://about.fb.com/ltam/news/2026/09/presentamos-muse-el-primer-agente-de-ia-personal-del-mundo-creado-para-todos/',
      type: 'Primary (Meta)'
    },
    S7: {
      id: 'S7',
      title: 'Meta debuts its Muse AI agent. Will consumers trust it?',
      publisher: 'TechCrunch',
      date: 'Sept 8, 2026',
      url: 'https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/',
      type: 'Secondary Reporting'
    },
    S8: {
      id: 'S8',
      title: 'As Meta bets big on Muse AI agent, early safety mishaps surface',
      publisher: 'Reuters (via Yahoo Tech)',
      date: 'Nov 18, 2026',
      url: 'https://tech.yahoo.com/ai/meta-ai/articles/meta-bets-big-muse-ai-110117371.html',
      type: 'Independent Reporting'
    },
    S9: {
      id: 'S9',
      title: "Can an AI shopping assistant make Santa's job easier?",
      publisher: 'Reuters',
      date: 'Nov 30, 2026',
      url: 'https://www.reuters.com/technology/can-an-ai-shopping-assistant-make-santas-job-easier-2026-11-30/',
      type: 'Independent Reporting'
    },
    S10: {
      id: 'S10',
      title: "What is Meta Muse? Meta's personal AI agent, explained",
      publisher: 'Everpod Guides & AI Agents Library',
      date: 'Oct 31 – Nov 19, 2026',
      url: 'https://everpod.ai/guides/what-is-meta-muse',
      type: 'Secondary Summary'
    }
  },

  chapters: [
    { id: 'ch-1', num: 1, short: 'First Contact', title: 'Meet Muse: Your Friendly Helper' },
    { id: 'ch-2', num: 2, short: 'Safety & Control', title: 'Safety, Control & Trust First' },
    { id: 'ch-3', num: 3, short: 'Getting Started', title: 'Your First 10 Minutes' },
    { id: 'ch-4', num: 4, short: 'How It Thinks', title: 'The 5-Step Mental Model' },
    { id: 'ch-5', num: 5, short: '20 Use Cases', title: '20 Progressive Use Cases' },
    { id: 'ch-6', num: 6, short: 'Tips & Gotchas', title: 'Practical Tips & Gentle Gotchas' },
    { id: 'ch-7', num: 7, short: 'Next Steps', title: 'Start Small — You’re the Boss' }
  ],

  approvalScenarios: [
    {
      id: 'email',
      title: 'Muse wants to send an email to your dentist',
      detail: 'Action: Send email via your connected Email Connector to "smile@brightdental.example" asking to move Thursday’s appointment to Friday morning.',
      recommended: 'once',
      feedback: {
        once: 'Great choice! Choosing "Allow once" for outgoing emails lets you double-check the wording and recipient every time before anything leaves your inbox.',
        always: 'Careful! "Always allow" for sending emails is risky for beginners—if Muse misunderstands a tone or date, it could send a message before you see it. Meta recommends monitoring actions carefully.',
        deny: 'Totally fine! Denying lets you ask Muse to just save it as a draft or show you the wording first so you can send it yourself.'
      }
    },
    {
      id: 'purchase',
      title: 'Muse wants to buy a $34 pair of headphones',
      detail: 'Action: Checkout at Best Buy for $33.73 using a one-time Link by Stripe card number.',
      recommended: 'once',
      feedback: {
        once: 'Spot on! Keeping purchases on "Allow once" ensures you always check the exact item, price, and delivery date before money is spent.',
        always: 'We strongly recommend against "Always allow" for purchases. Even with Link’s one-time cards and protections, you remain responsible for what your agent buys.',
        deny: 'Smart pause! If you’re unsure about the shipping date or price, denying lets you ask Muse to find a cheaper or faster option first.'
      }
    },
    {
      id: 'calendar',
      title: 'Muse wants to check your calendar for free afternoons',
      detail: 'Action: Read-only check of your connected Calendar Connector for next week.',
      recommended: 'once',
      feedback: {
        once: 'A safe, cautious start! Allowing once lets you see how Muse reads your schedule before deciding if you want to grant ongoing read-only access.',
        always: 'For low-risk, read-only actions like checking your own calendar, "Always allow" can be convenient once you trust the Connector—and you can revoke it anytime in Settings.',
        deny: 'No problem at all! You can always just type "I’m free Tuesday after 2 PM" in chat instead of connecting your calendar.'
      }
    }
  ],

  mentalModelSteps: [
    {
      step: 1,
      label: 'Goal',
      emoji: '🎯',
      summary: 'You share what you want in plain language.',
      example: '“Help me plan a cozy Saturday dinner for 4 friends. One is vegetarian and another avoids nuts.”'
    },
    {
      step: 2,
      label: 'Plan',
      emoji: '🗺️',
      summary: 'Muse breaks your goal into smaller steps and suggests a path.',
      example: 'Muse proposes a 3-course menu, checks a recipe reel you saved, and drafts a grocery list.'
    },
    {
      step: 3,
      label: 'Act',
      emoji: '⚙️',
      summary: 'Muse gets to work inside its own cloud computer (Muse Secure VM) and browser.',
      example: 'It opens its browser to check ingredient prices or builds a neat grocery checklist in your Library.'
    },
    {
      step: 4,
      label: 'Monitor',
      emoji: '👀',
      summary: 'Muse keeps working even if you close the app, and you can peek at its browser or activity log anytime.',
      example: 'You go walk the dog. Muse finishes checking store availability and prepares draft invites.'
    },
    {
      step: 5,
      label: 'Seek Approval',
      emoji: '✋',
      summary: 'Before anything consequential happens, Sentinel pauses and asks for your go-ahead.',
      example: 'A dialog pops up: “Ready to send 4 dinner invites and place a $48 grocery order?” You review and decide.'
    }
  ],

  chatExamples: [
    {
      id: 'meal',
      label: 'Ask for a quick plan',
      userLines: [
        'Can you give me 3 easy weeknight dinners using pasta and spinach?',
        'Oh, and keep each one under 20 minutes!'
      ],
      museReply: 'Got it—3 pasta-and-spinach dinners, all under 20 minutes! Notice you didn’t have to wait for me to finish before adding that second note. Here’s a quick list, and if you’d like, I can save them as a printable grocery card in your Library.'
    },
    {
      id: 'reminder',
      label: 'Set a gentle reminder',
      userLines: [
        'Remind me every Sunday at 6 PM to water the balcony plants.'
      ],
      museReply: 'Confirmed! I’ve scheduled a recurring Sunday 6:00 PM reminder to water the balcony plants. You can view or edit it anytime under the Assistant icon → Upcoming.'
    },
    {
      id: 'customize',
      label: 'Customize Muse’s style',
      userLines: [
        'Can I call you Pip? Please keep your answers short, warm, and skip tech jargon.'
      ],
      museReply: 'Hi! I’m Pip now. I’ll keep things short, warm, and jargon-free. You can ask me to change my name, style, or forget any preference whenever you like.'
    }
  ],

  useCases: [
    // LEVEL 1: TINY HELPERS (1-5)
    {
      id: 1,
      level: 1,
      title: 'Turn a messy voice note into a clean checklist',
      why: 'Clears your head in seconds without connecting any outside apps.',
      say: '“I’m going to ramble about everything I need to pack for my weekend trip—turn it into a neat checklist grouped by clothes, toiletries, and chargers.”',
      does: 'Organizes your thoughts into a clean document/artifact and saves it in your Library tab so you can refer back to it.',
      approve: 'None required (stays inside your Muse workspace).',
      next: 'Ask Muse to add a reminder the night before your trip to check the list.',
      sources: ['S3'],
      illustrative: false
    },
    {
      id: 2,
      level: 1,
      title: 'Summarize a long PDF you upload',
      why: 'Saves you from squinting at 20-page manuals, leases, or school newsletters.',
      say: '“Here’s my apartment’s new building rules PDF. Give me the 5 most important changes in plain English.”',
      does: 'Reads the uploaded PDF inside your Secure VM and pulls out key dates, rules, and action items.',
      approve: 'None required (uses only the file you uploaded).',
      next: 'Ask Muse to turn any deadlines in the PDF into reminders.',
      sources: ['S3'],
      illustrative: false
    },
    {
      id: 3,
      level: 1,
      title: 'Set a natural-language reminder',
      why: 'Helps you remember small chores without fiddling with calendar menus.',
      say: '“Remind me next Tuesday at 9 AM to call the pharmacy about my refill.”',
      does: 'Confirms the reminder details and schedules it in your Upcoming list.',
      approve: 'Muse confirms the date and time with you in chat.',
      next: 'Check the Assistant icon → Upcoming to see where your reminders live.',
      sources: ['S3'],
      illustrative: false
    },
    {
      id: 4,
      level: 1,
      title: 'Draft a polite, tricky message',
      why: 'Takes the stress out of awkward texts or emails while you stay 100% in charge of sending.',
      say: '“Help me write a warm, polite note to my neighbor asking if they could trim the branches hanging over our shared fence.”',
      does: 'Drafts a few gentle wording options right in the chat without connecting to your email or phone.',
      approve: 'None—you copy, tweak, and send it yourself.',
      next: 'Ask Muse to make it shorter or more casual until it sounds just like you.',
      sources: ['S1', 'S3'],
      illustrative: false
    },
    {
      id: 5,
      level: 1,
      title: 'Build a simple custom study guide or quiz',
      why: 'Turns any topic you’re curious about into a friendly, bite-sized practice sheet.',
      say: '“Make me a beginner’s study guide for basic Italian travel phrases, with a 5-question quiz at the end.”',
      does: 'Creates a structured guide artifact saved in your Library tab.',
      approve: 'None required.',
      next: 'Try Voice Mode (where available) to practice speaking the phrases out loud.',
      sources: ['S3', 'S5'],
      illustrative: false
    },

    // LEVEL 2: EVERYDAY ERRANDS (6-10)
    {
      id: 6,
      level: 2,
      title: 'Turn a saved recipe reel into a grocery list',
      why: 'Bridges the gap between “that looks delicious” and actually cooking it.',
      say: '“Take that lemon pasta reel I saved on Instagram and make a grocery list for 2 people—skip olive oil and salt, I already have those.”',
      does: 'Reads the recipe via your connected Instagram (or a link you paste) and builds a grouped shopping list.',
      approve: 'Connecting Instagram (opt-in) if you want Muse to pull saved reels directly.',
      next: 'Ask Muse to scale the same list up for 6 dinner guests.',
      sources: ['S1', 'S2'],
      illustrative: false
    },
    {
      id: 7,
      level: 2,
      title: 'Triage your morning inbox (read-only)',
      why: 'Highlights what actually needs a reply without giving Muse permission to send anything.',
      say: '“Look at my unread emails from the last 24 hours and list only the ones from real people that need a reply.”',
      does: 'Uses your read-only Email Connector to scan recent messages (without downloading your whole inbox unless asked) and summarizes them.',
      approve: 'One-time opt-in to connect email with Read-Only permissions.',
      next: 'Ask Muse to draft replies in chat so you can review and send them yourself.',
      sources: ['S1', 'S4'],
      illustrative: false
    },
    {
      id: 8,
      level: 2,
      title: 'Find open slots on your calendar',
      why: 'Ends the back-and-forth of checking three different days to meet a friend.',
      say: '“Check my calendar next week and tell me three 90-minute afternoon windows when I’m free for coffee.”',
      does: 'Reads your connected calendar and suggests clean time slots.',
      approve: 'Opt-in Calendar Connector permission (you choose read-only or write).',
      next: 'Ask Muse to draft a friendly invite message with those three times.',
      sources: ['S2', 'S4'],
      illustrative: false
    },
    {
      id: 9,
      level: 2,
      title: 'Compare prices on a household item',
      why: 'Saves you from opening ten browser tabs to check if a deal is actually good.',
      say: '“Compare prices and shipping times for a quiet desk fan under $45 from major retailers, and show me the top 3 options.”',
      does: 'Uses its own cloud browser inside Muse Secure VM to browse stores and summarize prices and links. (Note: some stores like Amazon block AI agents.)',
      approve: 'None for browsing; approval is only needed if you decide to buy.',
      next: 'Watch Muse’s browser window while it searches so you can see how it works.',
      sources: ['S2', 'S9'],
      illustrative: false
    },
    {
      id: 10,
      level: 2,
      title: 'Create a clean spreadsheet from messy receipts',
      why: 'Turns a pile of numbers into a tidy budget table without wrestling with formulas.',
      say: '“Here are photos of 6 home-repair receipts. Put the store, date, and total into a spreadsheet and add up the grand total.”',
      does: 'Reads your uploaded images and generates a spreadsheet artifact saved in your Library.',
      approve: 'None required (uses only the files you upload).',
      next: 'Ask Muse to group the expenses by category (paint, tools, hardware).',
      sources: ['S3'],
      illustrative: false
    },

    // LEVEL 3: MULTI-STEP PERSONAL PROJECTS (11-15)
    {
      id: 11,
      level: 3,
      title: 'Plan a dinner party with dietary notes',
      why: 'Keeps track of everyone’s preferences so nobody feels left out.',
      say: '“Plan a Saturday dinner for Alex, Sam, and Priya. Remember Sam is gluten-free. Suggest a menu, a prep timeline, and draft the invites.”',
      does: 'Combines your preferences, creates a menu and prep schedule, and prepares invite emails for your review.',
      approve: 'Sentinel asks for your explicit approval before any invite email is sent.',
      next: 'Tell Muse to remember Sam’s gluten-free preference for future meals (or forget it anytime).',
      sources: ['S1', 'S4'],
      illustrative: false
    },
    {
      id: 12,
      level: 3,
      title: 'Build a personal “Space” for a home project',
      why: 'Gives a multi-week project one cozy home inside Muse instead of losing track in chat.',
      say: '“Create a Space for my balcony garden refresh with a $150 budget tracker, plant list, and weekend checklist.”',
      does: 'Builds a custom interactive Space you can pin in the app and ask Muse to update as you make progress.',
      approve: 'None required.',
      next: 'Pin the Space so it’s one tap away when you’re at the garden center.',
      sources: ['S5'],
      illustrative: false
    },
    {
      id: 13,
      level: 3,
      title: 'Research and draft a weekend travel itinerary',
      why: 'Turns vague travel wishes into a realistic, day-by-day plan with real transit times.',
      say: '“Plan a relaxed 3-day train trip to Bath for two people in April. Focus on bookshops, bakeries, and quiet walks—under £600 total.”',
      does: 'Browses schedules, estimates costs, and builds a day-by-day itinerary artifact you can tweak.',
      approve: 'No approval needed for research; Sentinel will ask before any ticket or hotel booking.',
      next: 'Ask Muse to check your calendar to see which April weekend is completely open.',
      sources: ['S1', 'S5'],
      illustrative: false
    },
    {
      id: 14,
      level: 3,
      title: 'Buy a gift from a supported store with Link',
      why: 'Lets Muse handle the checkout form while your real card number stays hidden.',
      say: '“Find a well-reviewed ceramic pour-over coffee dripper under $40 at a supported store like Best Buy or Walmart, and get it ready for checkout.”',
      does: 'Finds options, confirms your pick, and prepares checkout using Link / Onelink by Stripe (which issues a one-time card number) or Shop Pay where supported.',
      approve: 'Sentinel requires your explicit approval of the exact item, store, and total before paying. (Note: some retailers like Amazon block AI checkout.)',
      next: 'Always choose “Allow once” for purchases and double-check the delivery date.',
      sources: ['S1', 'S5', 'S9'],
      illustrative: false
    },
    {
      id: 15,
      level: 3,
      title: 'Prepare a refund or bill-lowering request',
      why: 'Takes the dread out of gathering order numbers and writing customer-service forms.',
      say: '“My internet bill went up $15 this month. Draft a polite negotiation script and check competitor rates in my ZIP code so I’m ready.”',
      does: 'Researches local competitor offers in its browser and writes a clear, polite script (or fills a support form while you watch).',
      approve: 'Sentinel asks before submitting any form or sending any message on your behalf.',
      next: 'Keep the browser view open if Muse fills a form, so you can take over at any moment.',
      sources: ['S1', 'S2', 'S5'],
      illustrative: true
    },

    // LEVEL 4: ONGOING GOALS & LIGHT AUTOMATION (16-20)
    {
      id: 16,
      level: 4,
      title: 'Keep a flexible 5K or walking plan on track',
      why: 'Adjusts gently when real life gets busy instead of making you feel guilty.',
      say: '“Help me build up to walking 30 minutes four times a week. Check my calendar each Sunday evening and suggest the best days for the week ahead.”',
      does: 'Creates a personalized goal plan, checks your calendar, and sends a weekly check-in reminder.',
      approve: 'Calendar read access + recurring reminder setup.',
      next: 'Tell Muse when a week gets hectic so it can reshuffle your plan automatically.',
      sources: ['S1', 'S2', 'S3'],
      illustrative: true
    },
    {
      id: 17,
      level: 4,
      title: 'Weekly family calendar & meal-prep digest',
      why: 'Gives everyone a calm Sunday-evening snapshot of the week ahead.',
      say: '“Every Sunday at 5 PM, look at my calendar for the coming week, flag any busy evenings, and suggest quick dinners for those nights.”',
      does: 'Runs a scheduled check-in using your Calendar Connector and posts a friendly summary in chat.',
      approve: 'Calendar Connector (read-only) and scheduled task confirmation.',
      next: 'Ask Muse to turn the chosen dinners into a Monday morning grocery list.',
      sources: ['S2', 'S3', 'S4'],
      illustrative: true
    },
    {
      id: 18,
      level: 4,
      title: 'Monitor a long-running goal while you’re away',
      why: 'Muse keeps working in the background even after you close the app.',
      say: '“I’m saving $1,200 for a summer trip. Build a savings Space, check in with me on the 1st of each month, and suggest one small way to trim recurring costs.”',
      does: 'Maintains your Space, tracks milestones, and proactively checks in on your schedule.',
      approve: 'No financial account access needed—you can simply report your progress in chat.',
      next: 'Review your Memory settings occasionally so Muse only keeps goals you still care about.',
      sources: ['S1', 'S2', 'S5'],
      illustrative: true
    },
    {
      id: 19,
      level: 4,
      title: 'Organize a small-business social & ad check-in',
      why: 'Helps solo shop owners review performance without drowning in dashboards.',
      say: '“Review my connected Facebook Page and Instagram insights from this week, tell me which post did best, and draft 2 ideas for next week.”',
      does: 'Uses Muse for Small Business connectors to summarize analytics and draft campaign or post ideas.',
      approve: 'Meta states “nothing publishes, sends, or spends without your approval.”',
      next: 'Keep publishing set to manual approval until you’re completely comfortable with the tone.',
      sources: ['S2', 'S10'],
      illustrative: false
    },
    {
      id: 20,
      level: 4,
      title: 'Coordinate a multi-person weekend reunion',
      why: 'Brings together calendar checks, travel research, a shared Space, and supervised invites.',
      say: '“Help me organize a 4-friend reunion in October. Create a Space to track votes on dates, research 3 cabin options under $200/night, and draft an email with the top picks.”',
      does: 'Coordinates research in its cloud browser, organizes options in a Space, and drafts emails—pausing at every external step for your say-so.',
      approve: 'Sentinel asks before sending any email or making any reservation.',
      next: 'Afterward, open the Activity Log to review every step Muse took and disconnect any temporary services.',
      sources: ['S1', 'S2', 'S4', 'S5'],
      illustrative: true
    }
  ]
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingTime: string;
  category: string;
  cover: string;
  author: string;
  /** One block per item: a paragraph, `## Heading`, or `![description](image)`. */
  content: string[];
};

// Content lives in the database (managed from the admin panel). This array
// is the fallback if the DB is unreachable, and seeds an empty table.
export const posts: Post[] = [
  {
    slug: "what-an-ai-agent-does-while-you-sleep",
    title: "What an AI agent does while you sleep",
    excerpt:
      "A new enquiry arrives at 2 a.m. Here's what happens next when an AI agent is on duty, and where your own team still comes in.",
    date: "2026-12-27",
    readingTime: "2 min read",
    category: "AI agents",
    cover:
      "https://images.unsplash.com/photo-1640244674671-f32e0f186e12?auto=format&fit=crop&w=1600&h=1067&q=80",
    author: "TechAgents",
    content: [
      "Most enquiries don't arrive during office hours. Someone fills in your form late at night, sends a WhatsApp on a Friday evening, or messages three companies at once and buys from whoever answers first. If nobody replies until morning, you may never find out what you lost.",
      "An AI agent is software that handles that moment for you. It isn't a chatbot reading from a script. It's given a job, the information it needs and clear limits, and it carries the job through to the end.",
      "## One enquiry, start to finish",
      "Our Realtor AI CRM is a good example, because it was built for exactly this problem. Real estate agents lose hours phoning people who were never going to buy. So the system makes the first call itself.",
      "![A phone headset resting on an office desk](https://images.unsplash.com/photo-1719559519240-d6093e4dcac2?auto=format&fit=crop&w=1600&h=900&q=80)",
      "It asks one question at a time: budget, timeline, area and whether financing is in place. A second AI pass then reads the conversation, gives the lead a score and suggests what to do next.",
      "By the time a person looks at it, the slow part is done. The one manual step left is the follow-up, with someone already worth calling.",
      "## Watching is work too",
      "Not every agent talks to customers. Some just watch. Our Goethe Exam Manager checks exam booking pages every 15 minutes and sends an email the moment a new date opens. Nobody has to sit and refresh a page.",
      "It also watches itself. If a check keeps failing, it tells you, because a monitor that stops quietly is worse than having none.",
      "## What should stay with people",
      "We don't hand everything to an agent. Prices, refunds, complaints and anything you can't undo should still go to a person. A good agent knows when to stop and pass the conversation on, along with everything it has learned so far.",
      "It should also keep you posted. You should be able to see what it did, when, and why, without asking a developer.",
      "## Where to start",
      "Pick one task that is repetitive, happens often and has a clear finish. Sorting enquiries, sending reminders and checking stock are good first choices. Run the agent beside your team for a while, compare the results, and only then let it work alone.",
    ],
  },
  {
    slug: "why-we-study-your-business-first",
    title: "Why we study your business before we write any code",
    excerpt:
      "The software people avoid using is usually software nobody asked them about. This is how we find out what your team really needs.",
    date: "2026-12-27",
    readingTime: "2 min read",
    category: "Custom software",
    cover:
      "https://images.unsplash.com/photo-1586936893354-362ad6ae47ba?auto=format&fit=crop&w=1600&h=1067&q=80",
    author: "TechAgents",
    content: [
      "When a new system fails, it's rarely because the code was bad. It fails because it was built for how the work was described in a meeting, not for how it actually gets done.",
      "So before we design a single screen, we study the business.",
      "## We sit with the people who do the work",
      "Managers can tell you what should happen. The person at the desk can tell you what really happens: the spreadsheet that only one colleague understands, the order copied by hand from WhatsApp, the number that gets typed in three different places.",
      "Those details decide whether software saves time or wastes it. You only find them by watching and asking.",
      "## Then we look for the repeats",
      "We write down each step and mark the ones that are copied, checked or chased. Those are the best things to automate, because nobody enjoys them and mistakes creep in when people are busy.",
      "![A desk with printed charts, a calculator and a laptop](https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?auto=format&fit=crop&w=1600&h=900&q=80)",
      "A purchase order is a simple example. Many companies still fill in a template and work out the tax and discount by hand. Our LPO Estimator keeps the vendor list, numbers each order, does the totals as you type and prints a finished document. It's a small tool, but it removes a job people repeat all week.",
      "## Sometimes the answer is less software",
      "Studying the business also shows what not to build. For the NetworxHub product catalog, the client didn't need an online checkout. Enquiries were enough, sent through apps their customers already use. So every product has a WhatsApp and an email button, and their own staff can update the catalog without calling us.",
      "A full shop would have cost more and suited them less.",
      "## What this means for you",
      "Expect questions at the start. We'll ask to see the messy spreadsheet, not the tidy one. We'll talk to the people who will use the system every day, and show them early versions while changes are still easy.",
      "The result should feel familiar on the first morning. If your team needs a thick manual, we haven't finished our job.",
    ],
  },
  {
    slug: "five-security-checks-before-you-go-live",
    title: "Five security checks before your software goes live",
    excerpt:
      "Most break-ins use simple mistakes, not clever tricks. These five checks catch the common ones before a stranger does.",
    date: "2026-12-27",
    readingTime: "2 min read",
    category: "Cyber security",
    cover:
      "https://images.unsplash.com/photo-1768839721176-2fa91fdce725?auto=format&fit=crop&w=1600&h=1067&q=80",
    author: "TechAgents",
    content: [
      "Small businesses often assume attackers only go after big names. In practice, much of the scanning on the internet is automatic. It looks for any site with a known weakness, whoever owns it.",
      "The good news is that the usual weaknesses are well known, and you can check for them before launch.",
      "![A security screen listing which protections are safe and which need attention](https://images.unsplash.com/photo-1751448555253-f39c06e29d82?auto=format&fit=crop&w=1600&h=900&q=80)",
      "## 1. Look for exposed passwords and keys",
      "Passwords and access keys often end up inside the code while something is being built, then get forgotten. Anyone who sees the code can use them. Scan for them, remove them, and replace every key that was ever exposed. Deleting it isn't enough.",
      "## 2. Scan the code for known mistakes",
      "Tools can read through code and flag patterns that are known to be dangerous, such as trusting whatever a visitor types into a form. The OWASP Top 10 is a widely used list of these risks and a sensible place to start.",
      "## 3. Check who can open what",
      "Sign in as an ordinary user and try to reach the pages meant for managers. Then try to open another customer's record by changing the number in the address. If either one works, fix it before anything else.",
      "## 4. Try to break in",
      "A scan finds known patterns. A penetration test goes further and tries to get in the way an attacker would. Only ever run one on systems you own or have written permission to test.",
      "## 5. Restore a backup",
      "Having backups isn't the same as being able to use them. Restore one to a separate place, open it and check that the data is complete. Do it before you need it.",
      "## Make it a habit",
      "Security isn't a job you finish once. New weaknesses are found all the time, and every update can add one. That's why we built our own Security Scanning Toolkit: one command scans a project, runs an AI-driven penetration test and writes a dated report. When a check is that easy to run, it actually gets run.",
      "No check can promise that nothing will ever go wrong. But these five close the doors that are most often left open.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

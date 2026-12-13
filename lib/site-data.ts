export const SITE_URL = "https://kohl.design";

export const SITE_PROFILE = {
  name: "Henrik Kohl",
  siteName: "kohl.design",
  title: "Product / UX Designer & Builder",
  location: "Stockholm, Sweden",
  tagline: "Exceed expectations. It’s great business.",
  summary:
    "Product designer and builder based in Stockholm with over a decade of experience designing products, HR and workforce tools, and mobile apps. Currently Product Area Design Lead for core scheduling at Quinyx.",
  bio: [
    "I’m Henrik Kohl, a product designer and builder based in Stockholm.",
    "I like software that feels considered. Clear typography, calm layouts, and interactions that respond the way you expect them to.",
    "Outside of product work, I spend time tinkering with shaders, small web tools, and building interfaces with coding agents.",
  ],
  links: {
    website: "https://kohl.design",
    linkedin: "https://linkedin.com/in/henrikkohl",
    github: "https://github.com/bergets",
    skillsRepo: "https://github.com/bergets/skills",
    designSystem: "https://kohl.design/design-system",
    registry: "https://kohl.design/r/index.json",
  },
  colophon: {
    typography: "Cooper for headings, DM Sans for body and UI.",
    theme: "Pine, Crimson, and a WebGL shader background.",
    stack: "Next.js, React, Tailwind CSS, and Framer Motion.",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const SITE_NAV: NavItem[] = [
  { label: "Home", href: "/", description: "Start page and site directory" },
  { label: "Work", href: "/work", description: "Past roles, teams, and product work" },
  { label: "Projects", href: "/projects", description: "Small tools, playground experiments, and the design system" },
  { label: "Skills", href: "/skills", description: "Prompts and workflows for coding agents" },
  { label: "Notes", href: "/notes", description: "Short posts on design and building things" },
  { label: "About", href: "/about", description: "Who I am, what I use, and how this site is built" },
  { label: "Design System", href: "/design-system", description: "Tokens, components, anti-slop rules, and shadcn registry" },
];

export interface NoteEntry {
  slug: string;
  title: string;
  href: string;
  dateISO: string;
  displayDate: string;
  readingTime: string;
  snippet: string;
  markdownBody: string;
}

export const NOTES_DATA: NoteEntry[] = [
  {
    slug: "software-is-a-commodity",
    title: "Software Is a Commodity",
    href: "/notes/software-is-a-commodity",
    dateISO: "2026-12-12",
    displayDate: "Dec 12, 2026",
    readingTime: "1 min read",
    snippet:
      "When software itself is a commodity, the only lasting value a SaaS product brings is the expertise encoded inside it—and users only adopt it if they believe in you.",
    markdownBody: [
      "Software itself is a commodity now. Screens, workflows, and integrations used to be hard enough that shipping working software was a moat. When building is cheap, the mechanics of software are table stakes.",
      "That leaves SaaS with one real source of value: the expertise encoded inside it. Not the software, but how it instructs the user to think—through opinionated defaults, constraints, and a clear point of view on how the work should be done.",
      "And in a world where anyone can build their own tools, people will only use yours if they believe in you. When the code is easy to replicate, your worldview, taste, and domain judgment are the product.",
      "Read the note at https://kohl.design/notes/software-is-a-commodity.",
    ].join("\n\n"),
  },
  {
    slug: "prune-mercilessly",
    title: "Prune Mercilessly",
    href: "/notes/prune-mercilessly",
    dateISO: "2026-12-11",
    displayDate: "Dec 11, 2026",
    readingTime: "1 min read",
    snippet:
      "When building is cheap, output is easy—what matters is defining the outcome, checking if a feature earns its place, and cutting it if it doesn't.",
    markdownBody: [
      "Defining the outcome is even more important now that you can build almost anything. Output—features, flows, small additions—is cheap.",
      "Knowing whether what you built actually achieves the outcome you wanted is another thing. And when it doesn't—which is completely fine—it should be cut.",
      "When adding stuff is this easy, keeping what doesn't work isn't harmless. Leave enough un-cut features behind, and you quietly end up with a product that has too many features to actually use.",
      "Read the note at https://kohl.design/notes/prune-mercilessly.",
    ].join("\n\n"),
  },
  {
    slug: "optimize-for-now",
    title: "Optimize for Now",
    href: "/notes/optimize-for-now",
    dateISO: "2026-12-04",
    displayDate: "Dec 4, 2026",
    readingTime: "1 min read",
    snippet:
      "When building is cheap, you don't need to hedge for an imagined future—the cost to redo is low, and real-world learning is worth more than any sunk build cost.",
    markdownBody: [
      "Previously, building software was expensive enough that you had to design for both now and the future—adding extra abstractions and compromising today's clarity just so you wouldn't have to rebuild anything later.",
      "Now that building is cheap, you can always optimize for now. You don't have to compromise, because the investment to redo anything is so low.",
      "More importantly, once something meets the real world, you always learn something new that changes the plans anyway. Keeping that new knowledge in mind—and acting on it—is worth far more than any sunk build cost.",
      "Read the note at https://kohl.design/notes/optimize-for-now.",
    ].join("\n\n"),
  },
  {
    slug: "visualizing-research",
    title: "Visualise Research",
    href: "/notes/visualizing-research",
    dateISO: "2026-11-25",
    displayDate: "Nov 25, 2026",
    readingTime: "3 min read",
    snippet:
      "Why LLMs shouldn't flatten interviews into markdown bullet walls—and how service design artifacts keep synthesis spatial, relational, and grounded in evidence.",
    markdownBody: [
      "When you hand interview transcripts to an LLM, it defaults to flattening them into long markdown bullet walls. That strips away sequence, tension, handoffs, and the spatial relationships that make user research actionable.",
      "Service design artifacts—Journey Maps, Service Blueprints, Stakeholder Maps, and Opportunity Solution Trees—keep synthesis spatial, relational, and grounded in direct evidence.",
      "Read the interactive note at https://kohl.design/notes/visualizing-research or try the prototype at https://kohl.design/playground/research-artifacts.",
    ].join("\n\n"),
  },
  {
    slug: "canvas-and-harness",
    title: "The Canvas and the Harness",
    href: "/notes/canvas-and-harness",
    dateISO: "2026-11-24",
    displayDate: "Nov 24, 2026",
    readingTime: "2 min read",
    snippet:
      "Why designing with coding agents works best when you pair a spatial canvas for branching with your product's design system as the harness.",
    markdownBody: [
      "Designing with coding agents works best when you pair a spatial canvas for branching and exploring directions with your product's design system acting as the harness—plus a fast loop to deploy and share live URLs for real feedback.",
      "Read the full note at https://kohl.design/notes/canvas-and-harness.",
    ].join("\n\n"),
  },
  {
    slug: "type-scale-modes",
    title: "Type Scale Modes",
    href: "/notes/type-scale-modes",
    dateISO: "2026-11-23",
    displayDate: "Nov 23, 2026",
    readingTime: "2 min read",
    snippet:
      "Why one rigid type scale isn't enough, and how compact, editorial, and expressive modes let the same system fit different screens.",
    markdownBody: [
      "A single rigid type scale rarely fits every surface in a product. Compact, editorial, and expressive type scale modes let the same design system adapt cleanly from dense tools to calm reading views and hero surfaces.",
      "Read the full note at https://kohl.design/notes/type-scale-modes or see the docs at https://kohl.design/design-system/typography.",
    ].join("\n\n"),
  },
  {
    slug: "compound-design",
    title: "Compound Design",
    href: "/notes/compound-design",
    dateISO: "2026-11-22",
    displayDate: "Nov 22, 2026",
    readingTime: "2 min read",
    snippet:
      "A small skill that pulls design rules and anti-patterns out of your LLM chats and saves them to your design system, so you stop repeating yourself.",
    markdownBody: [
      "I put together a small agent skill called **compound-design**. It plugs into whatever design system you use—an `AGENTS.md`, a `design-system.md`, or just a notes file.",
      "When you design with an LLM, you end up giving the same feedback over and over. Use lighter borders. Don't wrap every list in a card. Skip the big stat boxes. Those decisions usually stay stuck in that one chat, so you have to repeat yourself next time.",
      "This skill fixes that. After a design session, it reads through the conversation, pulls out the rules and anti-patterns you landed on, and writes them back into your design system. Next time you start a chat, it already knows your taste.",
      "```bash\nnpx skills add bergets/skills\n```",
      "Source: https://github.com/bergets/skills",
    ].join("\n\n"),
  },
];

export interface SkillEntry {
  name: string;
  description: string;
  href: string;
  external?: boolean;
  authored?: boolean;
  installCommand?: string;
  rawUrl?: string;
}

export const SKILLS_DATA: SkillEntry[] = [
  {
    name: "compound-design",
    description:
      "Extracts design rules, taste decisions, and anti-patterns from LLM sessions and writes them back into your design system docs.",
    href: "https://github.com/bergets/skills",
    external: true,
    authored: true,
    installCommand: "npx skills add bergets/skills",
    rawUrl: `${SITE_URL}/skills/compound-design/SKILL.md`,
  },
  {
    name: "review-design",
    description:
      "Audits UI components, pages, and diffs against your design system rules, semantic tokens, and anti-slop guidelines before shipping.",
    href: "https://github.com/bergets/skills",
    external: true,
    authored: true,
    installCommand: "npx skills add bergets/skills",
  },
  {
    name: "research-artifacts",
    description:
      "Turns qualitative user research into spatial service design artifacts—Journey Maps, Service Blueprints, Stakeholder Maps, and Opportunity Solution Trees.",
    href: "https://github.com/bergets/skills",
    external: true,
    authored: true,
    installCommand: "npx skills add bergets/skills",
  },
  {
    name: "aiforui.dev/skills",
    description:
      "21 open-source UI and animation skills by Emil Kowalski for design engineering, motion, gestures, and mobile feel.",
    href: "https://aiforui.dev/skills",
    external: true,
    installCommand: "npx skills@latest add emilkowalski/skills",
  },
  {
    name: "stageshow",
    description:
      "Builds faux product UI as still illustrations or animated cursor demos—simplified, framed, and verified frame-by-frame.",
    href: "https://benji.org/stageshow",
    external: true,
    installCommand: "npx skills add benjitaylor/skills --skill stageshow",
  },
  {
    name: "icon-design",
    description:
      "Matches your app's product icons, audits SVG folders, or draws crisp custom icon sets verified at UI sizes.",
    href: "https://github.com/Jaksenc/icon-design",
    external: true,
    installCommand: "npx skills add Jaksenc/icon-design -g",
  },
  {
    name: "emil-design-eng",
    description: "Design engineering craft, tactile micro-interactions, and web animation sensibilities.",
    href: "https://aiforui.dev/skills",
    external: true,
    installCommand: "npx skills@latest add emilkowalski/skills",
  },
  {
    name: "apple-design",
    description: "Human Interface Guidelines for clarity, deference, depth, and native touch ergonomics.",
    href: "https://aiforui.dev/skills",
    external: true,
    installCommand: "npx skills@latest add emilkowalski/skills",
  },
  {
    name: "pen-dev",
    description: "Canvas-based design tooling and visual spec authoring workflows.",
    href: "https://pen.dev",
    external: true,
  },
  {
    name: "animate",
    description: "Spring physics, layout transitions, and reduced-motion-safe choreography with Motion.",
    href: "https://aiforui.dev/skills",
    external: true,
    installCommand: "npx skills@latest add emilkowalski/skills",
  },
  {
    name: "mobile-native",
    description: "PWA, safe-area insets, 44px touch targets, and mobile-native feel on the web.",
    href: "https://aiforui.dev/skills",
    external: true,
    installCommand: "npx skills@latest add emilkowalski/skills",
  },
  {
    name: "better-typography",
    description: "Practical typographic hierarchy, rhythm, measure, and optical alignment.",
    href: "https://practicaltypography.com",
    external: true,
  },
  {
    name: "write-swift",
    description: "Swift and SwiftUI idioms for native Apple platform interfaces.",
    href: "https://www.swift.org/documentation/",
    external: true,
  },
  {
    name: "ask-sonner",
    description: "Opinionated toast notification patterns and stacking feedback ergonomics.",
    href: "https://aiforui.dev/skills",
    external: true,
    installCommand: "npx skills@latest add emilkowalski/skills",
  },
];

export interface WorkHighlight {
  title: string;
  context: string;
  summary: string;
  outcome?: string;
}

export const SELECTED_WORK: WorkHighlight[] = [
  {
    title: "Quinyx Core Scheduling",
    context: "Quinyx · 2022–Present · Product Area Design Lead",
    summary:
      "Leading product design for the core scheduling experience — the main product Quinyx customers use every day to plan shifts, manage staffing, and run frontline operations.",
  },
  {
    title: "Aditro Mobile HR",
    context: "Aditro · 2017–2021 · Designer & Interim PM",
    summary:
      "Built mobile HR self-service apps for employees and managers from scratch in a small UX team of five. Ran stakeholder interviews, workshops, and iterative Adobe XD user testing across Sweden, taking the product from internal beta and pilot customers to full release.",
    outcome:
      "Used by organizations across the Nordics, helping improve HR services for Aditro's 500,000 users before its acquisition by SD Worx.",
  },
  {
    title: "Mediatek, Libero Kundklubb & Vera & John",
    context: "Lovable Rogues & Telegram Studios · 2013–2017",
    summary:
      "Client and agency UX work for well-known brands including Mediatek (external and event sites), Libero Kundklubb (quantitative user analysis), and Vera & John (mobile-first experience), alongside products like Auddly, Dockspot, and MammaFitness PT Online.",
  },
];

export interface CareerEntry {
  company: string;
  location: string;
  totalDuration?: string;
  overview?: string;
  roles: {
    title: string;
    period: string;
    type?: string;
    isCurrent?: boolean;
    description: string;
  }[];
}

export const CAREER_SUMMARY: CareerEntry[] = [
  {
    company: "Quinyx",
    location: "Stockholm",
    totalDuration: "4 yrs 2 mos",
    overview: "Workforce management platform for frontline teams.",
    roles: [
      {
        title: "Product Area Design Lead (UX/UI)",
        period: "Jul 2023 – Present",
        type: "Full-time",
        isCurrent: true,
        description:
          "Leading product design direction, UX strategy, and interface standards for Quinyx's core scheduling experience — the main product customers use.",
      },
      {
        title: "Product Designer",
        period: "Aug 2022 – Jul 2023",
        type: "Full-time",
        description:
          "Designed web and mobile workflows for frontline employees and managers, alongside design system components and prototypes.",
      },
    ],
  },
  {
    company: "Aditro",
    location: "Stockholm",
    totalDuration: "5 yrs 10 mos",
    overview: "Nordic HR, payroll, and employee self-service software, acquired by SD Worx.",
    roles: [
      {
        title: "UX Designer & Interim Product Manager",
        period: "Jan 2017 – Oct 2022",
        type: "Full-time",
        description:
          "Led UX and mobile product design for Aditro's cloud HR apps, turning legacy desktop admin flows into mobile self-service for employees and managers. Also stepped in as interim PM, ran customer presentations, and worked closely with sales and support.",
      },
    ],
  },
  {
    company: "Wemore AB",
    location: "Stockholm",
    totalDuration: "2 mos",
    roles: [
      {
        title: "UX Designer",
        period: "Jan 2017 – Feb 2017",
        type: "Contract",
        description: "Product discovery, UX structure, and wireframing for client engagements.",
      },
    ],
  },
  {
    company: "Lovable Rogues",
    location: "Stockholm",
    totalDuration: "1 yr 1 mo",
    roles: [
      {
        title: "UX Designer",
        period: "Jan 2016 – Jan 2017",
        type: "Full-time",
        description:
          "Requirements gathering, workshops, wireframes, and interactive prototypes for web and mobile products.",
      },
    ],
  },
  {
    company: "Telegram Studios",
    location: "Stockholm",
    totalDuration: "2 yrs 3 mos",
    roles: [
      {
        title: "UX Designer",
        period: "Oct 2013 – Dec 2015",
        type: "Full-time",
        description:
          "UX design, user behaviour analysis, information architecture, and user testing across digital services and client sites.",
      },
    ],
  },
  {
    company: "Nordnet Bank AB",
    location: "Stockholm",
    totalDuration: "3 mos",
    roles: [
      {
        title: "UX Designer",
        period: "Jun 2012 – Aug 2012",
        type: "Internship",
        description: "Worked on web banking interfaces, transaction flows, and usability improvements.",
      },
    ],
  },
];

export const PROJECTS_DATA = [
  {
    title: "kohl.design",
    meta: "Design system",
    description:
      "The components, tokens, and themes powering this site, built on Tailwind v4 and shadcn/ui.",
    href: "/design-system",
    actionText: "Open design system",
  },
  {
    title: "Skills",
    meta: "Prompts",
    description: "A collection of skills and prompts I use when building interfaces with LLMs.",
    href: "/skills",
    actionText: "View skills",
  },
  {
    title: "Fluid shader",
    meta: "WebGL",
    description:
      "The background shader running on the start page, reacting to movement and theme.",
    href: "/",
    actionText: "See on start page",
  },
] as const;

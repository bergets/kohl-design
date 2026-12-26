import * as React from "react";
import { ShieldAlert, CheckCircle as CheckCircle2, XCircle, ArrowRight, Sparkles } from "reicon-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Anti-Slop Guide — Kohl Design System",
  description: "Explicit rules to prevent AI-generated interface clichés.",
};

const ANTI_SLOP_RULES = [
  {
    id: "anti-slop-less-is-more",
    name: "Less is More (Cut in Half)",
    level: "MUST",
    summary: "Limit screens to a single primary surface and cut unnecessary widgets. If a view has more than 3 distinct visual sections, cut half of them.",
    rationale: "LLM agents naturally over-clutter screens with cards, sidebars, tips, and badges. Calm, human software gives content room to breathe.",
    correct: `<main className="space-y-6 max-w-2xl mx-auto">
  <header className="space-y-1">
    <h1 className="font-cooper text-2xl">Daily Rhythm</h1>
    <p className="text-sm text-muted-foreground">Astrid's schedule for today</p>
  </header>
  <Card className="divide-y divide-border/60">
    <div className="p-4">Morning nap · 1h 45m</div>
    <div className="p-4">Lunch · 12:30 PM</div>
  </Card>
</main>`,
    wrong: `<main className="grid grid-cols-3 gap-4">
  <Card>Daily Tips</Card>
  <Card>Sleep Stats</Card>
  <Card>Weather</Card>
  <Card>Milestones</Card>
  <Card>Recent Activity</Card>
</main>`,
  },
  {
    id: "anti-slop-sentences-over-numbers",
    name: "Sentences Over Giant Numbers",
    level: "NEVER",
    summary: "Never build dashboard slop with 3–4 boxed cards holding giant bold numbers (text-3xl font-bold) and colored icon squares. Summarize state in a calm, human editorial sentence.",
    rationale: "Giant numbers scream for attention and turn calm apps into analytics dashboards. Human language conveys context with warmth and restraint.",
    correct: `<p className="text-sm text-foreground">
  Astrid slept <span className="font-semibold">1h 45m</span> this morning · <span className="text-muted-foreground">Next nap in ~2h</span>
</p>`,
    wrong: `<div className="grid grid-cols-3 gap-4">
  <Card><p className="text-3xl font-bold">14h</p><span>Total Sleep</span></Card>
  <Card><p className="text-3xl font-bold">3</p><span>Naps</span></Card>
  <Card><p className="text-3xl font-bold">98%</p><span>Quality Score</span></Card>
</div>`,
  },
  {
    id: "anti-slop-no-card-fragmentation",
    name: "No Multi-Card Fragmentation",
    level: "NEVER",
    summary: "Never fragment a single view into 4+ separate small cards. Group related items into ONE unified surface with hairline dividers (divide-y divide-border/60).",
    rationale: "Scattering separate cards creates visual noise, chaotic borders, and elevation fatigue. Anchor the screen with a single cohesive card.",
    correct: `<Card className="divide-y divide-border/60">
  <div className="p-4">Active Session</div>
  <div className="p-4">History Log</div>
</Card>`,
    wrong: `<Card className="mb-4">Active Session</Card>
<Card className="mb-4">History Log</Card>
<Card className="mb-4">Upcoming</Card>
<Card>Summary</Card>`,
  },
  {
    id: "anti-slop-no-eyebrows",
    name: "No Small Eyebrows",
    level: "NEVER",
    summary: "Never put a tiny uppercase category or number (e.g. OVERVIEW, 01) above a title.",
    rationale: "The headline already names the section. Eyebrows add a redundant voice saying less.",
    correct: `<h2 className="font-cooper text-2xl font-normal">Recent Activity</h2>`,
    wrong: `<p className="text-xs uppercase tracking-widest text-muted-foreground">OVERVIEW</p>
<h2>Recent Activity</h2>`,
  },
  {
    id: "anti-slop-earn-surface",
    name: "Earn Your Card (Whitespace & Dividers First)",
    level: "MUST",
    summary: "Do not wrap every list, timeline, or section in a Card box. Use whitespace and hairline dividers (border-t + divide-y) first, reserve Card for genuinely distinct interactive or elevated units, and NEVER nest Card inside Card.",
    rationale: "Boxing every section in cards creates heavy visual noise and feels templated. Calm layouts let content breathe directly on the canvas.",
    correct: `<section className="space-y-4">
  <h2 className="font-cooper text-2xl">Experience</h2>
  <div className="border-t border-border/60 divide-y divide-border/60">
    <div className="py-5">Quinyx · 2022–Present</div>
    <div className="py-5">Aditro · 2017–2022</div>
  </div>
</section>`,
    wrong: `<Card className="mb-4">Quinyx · 2022–Present</Card>
<Card><Card>Nested content</Card></Card>`,
  },
  {
    id: "anti-slop-no-decoration",
    name: "No Random Gradients or Blob Blur",
    level: "NEVER",
    summary: "Never use background gradients, floating blur blobs, or colored side rails (border-l-4).",
    rationale: "Kohl's craft comes from Cooper typography, deep Midnight Pine surfaces, and intentional elevation. Random gradients look cheap.",
    correct: `<div className="bg-background text-foreground">`,
    wrong: `<div className="bg-gradient-to-r from-pine-900 to-crimson-900 blur-2xl">`,
  },
  {
    id: "anti-slop-no-cooper-body",
    name: "Cooper is Headline-Only",
    level: "NEVER",
    summary: "Never apply font-cooper to body copy, tables, form fields, badges, or buttons.",
    rationale: "Cooper is a characterful display serif. In small UI or body paragraphs, it impairs reading speed and legibility.",
    correct: `Display: <h1 className="font-cooper text-3xl">Title</h1>
Body: <p className="font-sans text-sm">Description text</p>`,
    wrong: `<p className="font-cooper text-xs">Description text</p>
<Button className="font-cooper">Submit</Button>`,
  },
  {
    id: "anti-slop-no-scroll-reveal",
    name: "No Scroll Entrance Reveals",
    level: "NEVER",
    summary: "Never add whileInView fade or slide animations that hide content until the user scrolls.",
    rationale: "Content that hides until scrolled slows down users and causes layout jumping.",
    correct: `<section className="space-y-3">...</section>`,
    wrong: `<motion.section whileInView={{ opacity: 1, y: 0 }}>`,
  },
  {
    id: "anti-slop-no-emoji",
    name: "No Emoji in UI Controls",
    level: "NEVER",
    summary: "Never use emoji in titles, buttons, or badges.",
    rationale: "Emoji render unpredictably across platforms and diminish professional software polish. Use standardized Reicon icons.",
    correct: `<Button variant="default">Record nap</Button>`,
    wrong: `<Button variant="default">Record nap 💤</Button>`,
  },
  {
    id: "anti-slop-no-height-mismatch",
    name: "No Mismatched Control Heights in Rows",
    level: "NEVER",
    summary: "Never mix mismatched control heights or ad-hoc pixel padding in the same horizontal row.",
    rationale: "Buttons, Segmented Tabs, Toggles, and Inputs must share the same size prop (xs: 28px, sm: 32px, default: 36px, lg: 40px) so their top and bottom baselines align with zero optical jitter.",
    correct: `<div className="flex items-center gap-2">
  <Input size="default" placeholder="Search..." />
  <Tabs defaultValue="all"><TabsList size="default">...</TabsList></Tabs>
  <Button size="default">Create</Button>
</div>`,
    wrong: `<div className="flex items-center gap-2">
  <Input size="default" />
  <Button size="sm">Create</Button>
</div>`,
  },
  {
    id: "anti-slop-no-badge-spam",
    name: "No Badge or Pill Spam",
    level: "NEVER",
    summary: "Never scatter badges or pills across every card, list row, or heading as decorative category tags. Use plain text or quiet typographic metadata instead.",
    rationale: "Overusing rounded-full pills creates visual confetti and dilutes real status signals. Reserve <Badge> strictly for genuine live status or removable filter tokens (max 1–2 per view).",
    correct: `<div className="space-y-1">
  <p className="text-xs text-muted-foreground">Design System</p>
  <h3 className="font-cooper text-2xl">kohl.design</h3>
</div>`,
    wrong: `<Card>
  <Badge>Design System</Badge>
  <Badge>Tailwind v4</Badge>
  <Badge>Production Ready</Badge>
  <h3>kohl.design</h3>
</Card>`,
  },
  {
    id: "anti-slop-readable-typography",
    name: "Readable Measure, Hierarchy & No Tiny/Justified Prose",
    level: "NEVER",
    summary: "Never render body copy below 12px, use tight leading, wide tracking, ALL CAPS, or text-justify on prose, skip heading levels (h1 -> h3), or stack icon tiles above headings.",
    rationale: "Keeping prose within --measure (58–66ch) with text-balance/text-pretty prevents orphan stub lines, uneven spacing rivers, and reading fatigue.",
    correct: `<div className="max-w-[var(--measure)] space-y-2">
  <h2 className="font-cooper text-2xl text-balance">Daily Rhythm</h2>
  <p className="text-sm leading-relaxed text-pretty">Calm, legible body copy.</p>
</div>`,
    wrong: `<div className="w-full">
  <div className="size-10 rounded-lg bg-primary/10 mb-2"><Icon /></div>
  <h3 className="text-[10px] tracking-widest uppercase text-justify">DAILY RHYTHM</h3>
</div>`,
  },
  {
    id: "anti-slop-clean-contrast-and-surfaces",
    name: "No Gradient Text, Washed-Out Gray Ink, or Surface Clichés",
    level: "NEVER",
    summary: "Never use bg-clip-text gradient headlines, low-contrast gray text on colored backgrounds, hard offset neo-brutalist shadows, extreme blob radii on cards, repeating-gradient stripes, or crude SVG mascots.",
    rationale: "Colored surfaces require surface-matched foreground ink tokens for WCAG contrast; gimmick shadows and gradient text cheapen the craft.",
    correct: `<div className="bg-pine-50 text-pine-900 dark:bg-pine-900 dark:text-pine-50 p-4 rounded-lg">
  <h2 className="font-cooper text-2xl">Pine Surface</h2>
</div>`,
    wrong: `<div className="bg-pine-600 text-neutral-400 shadow-[4px_4px_0_#000] rounded-[44px]">
  <h2 className="bg-gradient-to-r from-pine-300 to-crimson-300 bg-clip-text text-transparent">Title</h2>
</div>`,
  },
  {
    id: "anti-slop-layout-proximity-and-overflow",
    name: "Respect Proximity, Padding & Overflow Boundaries",
    level: "NEVER",
    summary: "Never place a heading closer to the previous section than its own content, clip menus inside overflow-hidden, let text overflow or touch viewport edges, or leave scroller cards flush against the edge.",
    rationale: "Clear grouping requires tighter spacing between a heading and its own content, plus safe container padding so menus and cards never clip.",
    correct: `<section className="space-y-3 pt-8">
  <h2 className="font-cooper text-2xl">Schedule</h2>
  <div className="px-4 overflow-x-auto flex gap-3">...</div>
</section>`,
    wrong: `<section className="mb-8">...</section>
<h2 className="mb-8">Schedule</h2>
<div className="overflow-hidden"><DropdownMenu /></div>`,
  },
  {
    id: "anti-slop-no-decorative-motion",
    name: "No Decorative Motion Clichés",
    level: "NEVER",
    summary: "Never add pulsing status dots to static labels, blinking decorative cursors, auto-scrolling logo marquees, or overly bouncy overshoot springs on dialogs.",
    rationale: "Motion should communicate real state or physical transitions. Reserve pulsing indicators strictly for genuine live-updating status.",
    correct: `<span className="text-xs text-muted-foreground">All systems operational</span>`,
    wrong: `<span className="inline-flex items-center gap-1.5">
  <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
  Systems operational
</span>`,
  },
  {
    id: "anti-slop-human-copy",
    name: "No AI Marketing Slop or Forced Contrast",
    level: "NEVER",
    summary: "Never write generic hype ('Supercharge', 'World-class', 'Next-generation'), forced contrast ('Not a feature. A platform.'), 'X theater' framing, or em-dash overuse in short UI copy.",
    rationale: "Specific, plainspoken language builds trust; templated AI copy immediately signals low-effort generation.",
    correct: `<p className="text-sm text-muted-foreground">Track naps, feeds, and milestones in one place.</p>`,
    wrong: `<p className="text-sm">Supercharge your workflow — world-class, next-generation. Not an app. A platform.</p>`,
  },
  {
    id: "anti-slop-resilient-imagery",
    name: "No Broken Imagery or Opacity-Zero Traps",
    level: "NEVER",
    summary: "Never ship broken or empty image sources, heavy text-obscuring washes over photos, or opacity: 0 content gated on JS reveal handlers.",
    rationale: "Content must be immediately visible and imagery must load cleanly with intentional framing.",
    correct: `<img src="/books/fox/cover.jpg" alt="The Little Fox cover" className="object-cover" />`,
    wrong: `<div className="opacity-0" data-reveal="true">
  <img src="" alt="" />
</div>`,
  },
  {
    id: "anti-slop-plain-literal-text",
    name: "Delete Redundant Copy, Sublabels & Separator Characters",
    level: "NEVER",
    summary: "Delete all text the user can act without, show each fact once per page, keep HTML inputs to 1 label (except error codes), put secondary help in tooltips, name exact button actions ('Create X', not 'Submit'), and never join words with separator characters ('word · word', 'a | b').",
    rationale: "Redundant sublabels, tech jargon, and inline dot/pipe strings force users to parse clutter instead of acting.",
    correct: `<div className="space-y-1.5">
  <Label htmlFor="project-name">Project name</Label>
  <Input id="project-name" />
  <Button>Create project</Button>
</div>`,
    wrong: `<div className="space-y-1">
  <Label>Project name</Label>
  <p className="text-xs text-muted-foreground">Enter the slug for your project repo</p>
  <Input />
  <span>Active · Public · v2</span>
  <Button>Submit</Button>
</div>`,
  },
  {
    id: "anti-slop-no-sparkles-or-dead-sections",
    name: "No Sparkles Icon, Low-Value Data, or Dead Sections",
    level: "NEVER",
    summary: "Never use IconSparkles/Sparkles, unnecessary counts, timestamps, or share bars unless actionable. Hide sections that don't apply, and show an empty state with a CTA only when the user can add the missing data.",
    rationale: "Decorative sparkles and empty placeholders add noise without helping the user complete a task.",
    correct: `{items.length > 0 && (
  <section className="space-y-3">
    <h2 className="font-cooper text-2xl">Saved quotes</h2>
    <QuoteList items={items} />
  </section>
)}`,
    wrong: `<section>
  <h2><Sparkles /> AI Summary · Updated 2m ago · 0 items</h2>
  <p>No items yet.</p>
</section>`,
  },
  {
    id: "anti-slop-zero-layout-shift",
    name: "Zero Layout Shift, Single Skeletons & URL State",
    level: "MUST",
    summary: "Reserve space for loading, hover, and selected states (never change font-weight on selection). Use one skeleton matching the final layout, never nest modals, make full rows clickable with a visible cue, cap long lists with 'Show more', and keep tabs/filters in the URL.",
    rationale: "Stable geometry, predictable row targets, and shareable URLs make interfaces feel solid and dependable.",
    correct: `<Link href="/notes/compound-design" className="flex items-center justify-between py-4 hover:bg-muted/40">
  <span className="font-medium">Compound Design</span>
  <ArrowUpRight className="size-4 text-muted-foreground" />
</Link>`,
    wrong: `<div className="py-4">
  <span className={active ? "font-bold" : "font-normal"}>Compound Design</span>
  <Link href="/notes/compound-design">Open</Link>
</div>`,
  },
  {
    id: "anti-slop-consistency-and-cleanup",
    name: "Consistent Sibling Pages, Literal Monospace & Clean Removal",
    level: "MUST",
    summary: "Reuse existing components across all sibling pages, show logos instead of words for integrations when possible, reserve monospace for literal machine text (code, commands, IDs), draw charts with straight lines and square marks, and clean up obsolete plumbing when removing UI.",
    rationale: "System-wide consistency and ruthless dead-code removal keep the codebase and interface coherent over time.",
    correct: `<code className="font-mono text-xs">npm run build</code>`,
    wrong: `<span className="font-mono text-sm">Select an option from the dropdown</span>`,
  },
];

export default function AntiSlopPage() {
  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-600 dark:text-crimson-400">
          <ShieldAlert className="size-4" />
          <span>Foundation Directives</span>
        </div>
        <h1 className="font-cooper text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
          The Anti-Slop Guide
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          The explicit habits of generated AI interfaces to avoid, and the exact patterns to use instead. Modeled directly on the proven specification from Lime on design.how.
        </p>
      </div>

      {/* Rules List */}
      <div className="space-y-6">
        {ANTI_SLOP_RULES.map((rule, idx) => (
          <Card key={rule.id} variant="default" className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/80 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {rule.name}
                </h3>
              </div>
              <Badge
                variant={rule.level === "NEVER" ? "destructive" : "default"}
                size="sm"
                className="w-fit"
              >
                {rule.level}
              </Badge>
            </div>

            <p className="text-sm text-foreground leading-relaxed">
              {rule.summary}
            </p>
            <p className="text-xs text-muted-foreground italic">
              Why: {rule.rationale}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 font-mono text-xs">
              {/* Correct Block */}
              <div className="rounded-[var(--radius-sm)] border border-emerald-500/30 bg-emerald-50/20 dark:bg-emerald-950/20 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-sans font-semibold text-xs">
                  <CheckCircle2 className="size-3.5" />
                  <span>Correct</span>
                </div>
                <pre className="text-emerald-900 dark:text-emerald-200 overflow-x-auto whitespace-pre-wrap text-[11px] leading-relaxed">
                  {rule.correct}
                </pre>
              </div>

              {/* Wrong Block */}
              <div className="rounded-[var(--radius-sm)] border border-red-500/30 bg-red-50/20 dark:bg-red-950/20 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-red-700 dark:text-red-400 font-sans font-semibold text-xs">
                  <XCircle className="size-3.5" />
                  <span>Wrong</span>
                </div>
                <pre className="text-red-900 dark:text-red-200 overflow-x-auto whitespace-pre-wrap text-[11px] leading-relaxed">
                  {rule.wrong}
                </pre>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TransitionLink } from "@/components/TransitionLink";
import { ScrollSettle } from "@/components/ScrollSettle";

export const metadata: Metadata = {
  title: "Notes & Writing — kohl.design",
  description: "Essays, design engineering observations, and thoughts on software craft.",
};

interface NoteItem {
  title: string;
  href: string;
  date: string;
  snippet: string;
  transitionName?: string;
}

const NOTES: NoteItem[] = [
  {
    title: "Software Is a Commodity",
    href: "/notes/software-is-a-commodity",
    date: "Dec 12, 2026",
    snippet:
      "When software itself is a commodity, the only lasting value a SaaS product brings is the expertise encoded inside it—and users only adopt it if they believe in you.",
    transitionName: "note-title-software-is-a-commodity",
  },
  {
    title: "Prune Mercilessly",
    href: "/notes/prune-mercilessly",
    date: "Dec 11, 2026",
    snippet:
      "When building is cheap, output is easy—what matters is defining the outcome, checking if a feature earns its place, and cutting it if it doesn't.",
    transitionName: "note-title-prune-mercilessly",
  },
  {
    title: "Optimize for Now",
    href: "/notes/optimize-for-now",
    date: "Dec 4, 2026",
    snippet:
      "When building is cheap, you don't need to hedge for an imagined future—the cost to redo is low, and real-world learning is worth more than any sunk build cost.",
    transitionName: "note-title-optimize-for-now",
  },
  {
    title: "Visualise Research",
    href: "/notes/visualizing-research",
    date: "Nov 25, 2026",
    snippet:
      "Why LLMs shouldn't flatten interviews into markdown bullet walls—and how service design artifacts keep synthesis spatial, relational, and grounded in evidence.",
    transitionName: "note-title-visualizing-research",
  },
  {
    title: "The Canvas and the Harness",
    href: "/notes/canvas-and-harness",
    date: "Nov 24, 2026",
    snippet:
      "Why designing with coding agents works best when you pair a spatial canvas for branching with your product's design system as the harness.",
    transitionName: "note-title-canvas-and-harness",
  },
  {
    title: "Type Scale Modes",
    href: "/notes/type-scale-modes",
    date: "Nov 23, 2026",
    snippet:
      "Why one rigid type scale isn't enough, and how compact, editorial, and expressive modes let the same system fit different screens.",
    transitionName: "note-title-type-scale-modes",
  },
  {
    title: "Compound Design",
    href: "/notes/compound-design",
    date: "Nov 22, 2026",
    snippet:
      "A small skill that pulls design rules and anti-patterns out of your LLM chats and saves them to your design system, so you stop repeating yourself.",
    transitionName: "note-title-compound-design",
  },
];

export default function NotesPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-6 sm:pb-8 md:pb-12 lg:pb-14">

      {/* Main Content Area */}
      <div className="my-auto py-10 sm:py-16 w-full max-w-2xl mx-auto space-y-8 sm:space-y-12">
        <div className="space-y-4">
          <h1
            style={{ viewTransitionName: "page-title-notes" }}
            className={`${cooper.className} w-fit text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-pine-800 dark:text-crimson-100 transition-colors duration-300`}
          >
            Notes
          </h1>
          <p className="max-w-[62ch] text-base sm:text-lg text-pine-700/80 dark:text-pine-200/80 leading-relaxed font-sans">
            Occasional writing on design, interfaces, and building for the web.
          </p>
        </div>

        {/* Notes List / Empty State */}
        <div
          style={{ viewTransitionName: "page-content" }}
          className="w-full border-t border-pine-800/10 dark:border-[#3B7D6F]/25 divide-y divide-pine-800/10 dark:divide-[#3B7D6F]/25"
        >
          {NOTES.length === 0 ? (
            <p className="py-8 text-sm sm:text-base text-muted-foreground">
              No notes published yet.
            </p>
          ) : (
            NOTES.map((note) => (
              <ScrollSettle key={note.title}>
                <TransitionLink
                  href={note.href}
                  className="block group py-6 sm:py-8 space-y-2 transition-colors"
                >
                  <article className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <h2
                        style={
                          note.transitionName
                            ? { viewTransitionName: note.transitionName }
                            : undefined
                        }
                        className={`${cooper.className} w-fit text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#A8E3D2] transition-colors`}
                      >
                        {note.title}
                      </h2>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[62ch]">
                      {note.snippet}
                    </p>
                    <div className="flex items-center gap-3 pt-1 text-xs font-mono text-muted-foreground/70">
                      <span>{note.date}</span>
                    </div>
                  </article>
                </TransitionLink>
              </ScrollSettle>
            ))
          )}
        </div>
      </div>

      </main>
      <SiteFooter />
    </div>
  );
}

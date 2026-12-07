import type { Metadata } from "next";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { TransitionLink } from "@/components/TransitionLink";

export const metadata: Metadata = {
  title: "Optimize for Now — kohl.design",
  description:
    "When building is cheap, you don't need to hedge for an imagined future—the cost to redo is low, and real-world learning is worth more than any sunk build cost.",
};

export default function OptimizeForNowNotePage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-28 md:pb-14">
        <div className="my-auto py-10 sm:py-16 w-full max-w-2xl mx-auto">
          <article className="w-full space-y-8">
            <div className="space-y-4">
              <TransitionLink
                href="/notes"
                className="inline-flex items-center text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to notes
              </TransitionLink>

              <h1
                style={{ viewTransitionName: "note-title-optimize-for-now" }}
                className={`${cooper.className} w-fit text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-pine-800 dark:text-crimson-100`}
              >
                Optimize for Now
              </h1>

              <p className="text-xs font-mono text-muted-foreground">
                Dec 4, 2026 · 1 min read
              </p>
            </div>

            <div
              style={{ viewTransitionName: "page-content" }}
              className="border-t border-border/60 pt-8 space-y-5 font-sans text-base text-foreground/90 leading-relaxed [&_p]:max-w-[62ch]"
            >
              <p>
                Previously, building software was expensive enough that you had
                to design for both now and the future—adding extra abstractions
                and compromising today&apos;s clarity just so you wouldn&apos;t
                have to rebuild anything later.
              </p>

              <p>
                Now that building is cheap, you can{" "}
                <strong className="font-semibold text-foreground">
                  always optimize for now
                </strong>
                . You don&apos;t have to compromise, because the investment to
                redo anything is so low.
              </p>

              <p>
                More importantly, once something meets the real world, you
                always learn something new that changes the plans anyway.
                Keeping that new knowledge in mind—and acting on it—is worth far
                more than any sunk build cost.
              </p>
            </div>
          </article>
        </div>

        <footer className="w-full pt-6 text-xs text-pine-600/70 dark:text-pine-400/50">
          <span>kohl.design · 2026</span>
        </footer>
      </main>
    </div>
  );
}

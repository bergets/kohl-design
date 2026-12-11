import type { Metadata } from "next";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { TransitionLink } from "@/components/TransitionLink";

export const metadata: Metadata = {
  title: "Prune Mercilessly — kohl.design",
  description:
    "When building is cheap, output is easy—what matters is defining the outcome, checking if a feature earns its place, and cutting it if it doesn't.",
};

export default function PruneMercilesslyNotePage() {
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
                style={{ viewTransitionName: "note-title-prune-mercilessly" }}
                className={`${cooper.className} w-fit text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-pine-800 dark:text-crimson-100`}
              >
                Prune Mercilessly
              </h1>

              <p className="text-xs font-mono text-muted-foreground">
                Dec 11, 2026
              </p>
            </div>

            <div
              style={{ viewTransitionName: "page-content" }}
              className="border-t border-border/60 pt-8 space-y-5 font-sans text-base text-foreground/90 leading-relaxed [&_p]:max-w-[62ch]"
            >
              <p>
                Defining the outcome is even more important now that you can
                build almost anything. Output—features, flows, small
                additions—is cheap.
              </p>

              <p>
                Knowing whether what you built actually achieves the outcome you
                wanted is another thing. And when it doesn&apos;t—which is
                completely fine—it should be{" "}
                <strong className="font-semibold text-foreground">cut</strong>.
              </p>

              <p>
                When adding stuff is this easy, keeping what doesn&apos;t work
                isn&apos;t harmless. Leave enough un-cut features behind, and
                you quietly end up with a product that has too many features to
                actually use.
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

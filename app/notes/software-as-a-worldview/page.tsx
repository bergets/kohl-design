import type { Metadata } from "next";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { TransitionLink } from "@/components/TransitionLink";

export const metadata: Metadata = {
  title: "Software as a Worldview — kohl.design",
  description:
    "Great software isn't just screens and workflows—it's encoded expertise, a point of view on how the work should be done.",
};

export default function SoftwareAsWorldviewNotePage() {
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
                style={{ viewTransitionName: "note-title-software-is-a-commodity" }}
                className={`${cooper.className} w-fit text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-pine-800 dark:text-crimson-100`}
              >
                Software as a Worldview
              </h1>

              <p className="text-xs font-mono text-muted-foreground">
                Dec 12, 2026 · 1 min read
              </p>
            </div>

            <div
              style={{ viewTransitionName: "page-content" }}
              className="border-t border-border/60 pt-8 space-y-5 font-sans text-base text-foreground/90 leading-relaxed [&_p]:max-w-[62ch]"
            >
              <p>
                The best software doesn&apos;t just store your data or automate
                clicks. It encodes a{" "}
                <strong className="font-semibold text-foreground">
                  worldview
                </strong>
                —a clear, opinionated point of view on how the work should be
                done.
              </p>

              <p>
                Through defaults, constraints, and vocabulary, great products
                teach you how to think. What you&apos;re really adopting
                isn&apos;t the code or the interface, but the{" "}
                <strong className="font-semibold text-foreground">
                  expertise encoded inside it
                </strong>
                .
              </p>

              <p>
                And when anyone can piece together generic screens and
                workflows, people only stick with a product if they{" "}
                <strong className="font-semibold text-foreground">
                  believe in you
                </strong>
                —your taste, your domain judgment, and the way of working your
                tool represents.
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

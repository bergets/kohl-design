import type { Metadata } from "next";
import Link from "next/link";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Software Is a Commodity — kohl.design",
  description:
    "When software itself is a commodity, the only lasting value a SaaS product brings is the expertise encoded inside it—and users only adopt it if they believe in you.",
};

export default function SoftwareIsCommodityNotePage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-28 md:pb-14">
        <div className="my-auto py-10 sm:py-16 w-full max-w-5xl mx-auto">
          <article className="w-full max-w-2xl space-y-8">
            <div className="space-y-4">
              <Link
                href="/notes"
                className="inline-flex items-center text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to notes
              </Link>

              <h1
                className={`${cooper.className} text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-pine-800 dark:text-crimson-100`}
              >
                Software Is a Commodity
              </h1>

              <p className="text-xs font-mono text-muted-foreground">
                Dec 12, 2026 · 1 min read
              </p>
            </div>

            <div className="border-t border-border/60 pt-8 space-y-5 font-sans text-base text-foreground/90 leading-relaxed">
              <p>
                Software itself is a commodity now. Screens, workflows, and
                integrations used to be hard enough that shipping working
                software was a moat. When building is cheap, the mechanics of
                software are table stakes.
              </p>

              <p>
                That leaves SaaS with one real source of value:{" "}
                <strong className="font-semibold text-foreground">
                  the expertise encoded inside it
                </strong>
                . Not the software, but how it instructs the user to
                think—through opinionated defaults, constraints, and a clear
                point of view on how the work should be done.
              </p>

              <p>
                And in a world where anyone can build their own tools, people
                will only use yours if they{" "}
                <strong className="font-semibold text-foreground">
                  believe in you
                </strong>
                . When the code is easy to replicate, your worldview, taste, and
                domain judgment are the product.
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

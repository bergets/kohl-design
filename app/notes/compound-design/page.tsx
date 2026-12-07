import type { Metadata } from "next";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TransitionLink } from "@/components/TransitionLink";
import { SITE_PROFILE, SITE_URL } from "@/lib/site-data";
import { InstallBar } from "./InstallBar";

export const metadata: Metadata = {
  title: "Compound Design — kohl.design",
  description:
    "A small skill that pulls design rules and anti-patterns out of your LLM chats and saves them to your design system.",
};

const STEPS = [
  {
    step: "1. Design & critique",
    detail: "Work through layouts and give feedback like you normally do.",
  },
  {
    step: "2. Extract rules",
    detail: "Pull out the taste decisions and anti-patterns you landed on.",
  },
  {
    step: "3. Write to system",
    detail: "Save them into AGENTS.md or design-system.md for next time.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Compound Design",
  datePublished: "2026-11-22",
  url: `${SITE_URL}/notes/compound-design`,
  description:
    "A small skill that pulls design rules and anti-patterns out of your LLM chats and saves them to your design system.",
  author: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_PROFILE.name,
    url: SITE_URL,
  },
  publisher: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_PROFILE.name,
  },
};

export default function CompoundDesignNotePage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-12 md:pb-14">
        <div className="my-auto py-10 sm:py-16 w-full max-w-2xl mx-auto">
          <article className="w-full max-w-2xl space-y-8">
            <div className="space-y-4">
              <TransitionLink
                href="/notes"
                className="inline-flex items-center text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Back to notes
              </TransitionLink>

              <h1
                style={{ viewTransitionName: "note-title-compound-design" }}
                className={`${cooper.className} w-fit text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-pine-800 dark:text-crimson-100`}
              >
                Compound Design
              </h1>

              <p className="text-xs font-mono text-muted-foreground">
                <time dateTime="2026-11-22">Nov 22, 2026</time> · 2 min read ·{" "}
                <a
                  href="/skills/compound-design/SKILL.md"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  SKILL.md
                </a>
              </p>
            </div>

            <div
              style={{ viewTransitionName: "page-content" }}
              className="border-t border-border/60 pt-8 space-y-8 font-sans text-base text-foreground/90 leading-relaxed [&_p]:max-w-[62ch]"
            >
              <div className="space-y-5">
                <p>
                  I put together a small agent skill called{" "}
                  <strong className="font-semibold text-foreground">
                    compound-design
                  </strong>
                  . It plugs into whatever design system you use—an{" "}
                  <code className="font-mono text-sm text-foreground bg-muted px-1.5 py-0.5 rounded">
                    AGENTS.md
                  </code>
                  , a{" "}
                  <code className="font-mono text-sm text-foreground bg-muted px-1.5 py-0.5 rounded">
                    design-system.md
                  </code>
                  , or just a notes file.
                </p>

                <InstallBar />
              </div>

              <blockquote className="rounded-xl bg-muted/40 border border-border/60 p-5 space-y-1.5">
                <p className="text-xs font-mono text-muted-foreground">
                  The idea
                </p>
                <p className="text-sm sm:text-base text-foreground leading-relaxed">
                  You rarely have all the design rules figured out from the
                  start. A system forms as you actually start designing and people
                  start experiencing it.
                </p>
              </blockquote>

              <p>
                When you work with an LLM, you end up giving the same feedback
                over and over. Use lighter borders. Don&apos;t wrap every list in
                a card. Skip the big stat boxes. Those decisions usually stay
                stuck in that one chat, so you have to repeat yourself next time.
              </p>

              {/* Side-by-side comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-muted/30 border border-border/60 p-5 space-y-2.5">
                  <p className="text-xs font-mono text-muted-foreground">
                    In the chat
                  </p>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    &ldquo;Make the borders lighter. Don&apos;t wrap every list in
                    a card. Skip the big stat boxes.&rdquo;
                  </p>
                </div>

                <div className="rounded-xl bg-muted/60 border border-border/60 p-5 space-y-2.5">
                  <p className="text-xs font-mono text-foreground">
                    Saved to AGENTS.md
                  </p>
                  <ul className="space-y-2 text-sm text-foreground/90 leading-relaxed">
                    <li>
                      Use hairline dividers (
                      <code className="font-mono text-xs bg-background/80 px-1 py-0.5 rounded">
                        divide-y divide-border/60
                      </code>
                      ) before reaching for a Card.
                    </li>
                    <li>Never build 3-column stat boxes with giant numbers.</li>
                  </ul>
                </div>
              </div>

              <p>
                This skill fixes that. After a design session, it reads through
                the conversation, pulls out the rules and anti-patterns you
                landed on, and writes them back into your design system. Next
                time you start a chat, it already knows your taste.
              </p>

              <p>
                There is also a companion skill called{" "}
                <strong className="font-semibold text-foreground">
                  review-design
                </strong>{" "}
                in the same repo. Before you ship, it reads those rules—even from
                an upstream design system—and checks your UI against them.
              </p>

              {/* 3-step strip */}
              <div className="border-t border-border/60 pt-6 space-y-4">
                <p className="text-xs font-mono text-muted-foreground">
                  How a session compounds
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {STEPS.map((item) => (
                    <div key={item.step} className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        {item.step}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

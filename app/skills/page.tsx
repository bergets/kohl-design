import type { Metadata } from "next";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollSettle } from "@/components/ScrollSettle";
import { SITE_URL, SKILLS_DATA } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Skills — kohl.design",
  description:
    "Curated collection of favourite LLM skills for design engineering, animation, and tactile software craft.",
};

export default function SkillsPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-10 sm:pb-14">
        <div className="my-auto py-10 sm:py-16 w-full max-w-2xl mx-auto space-y-8 sm:space-y-12">
          <div className="space-y-4">
            <h1
              style={{ viewTransitionName: "page-title-skills" }}
              className={`${cooper.className} w-fit text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-pine-800 dark:text-crimson-100 transition-colors duration-300`}
            >
              Skills
            </h1>
            <p className="max-w-[62ch] text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
              Prompts and workflows I use with coding agents. Agents can read the
              index at{" "}
              <a
                href="/skills/index.json"
                className="font-mono text-xs sm:text-sm text-foreground underline underline-offset-4 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
              >
                /skills/index.json
              </a>
              .
            </p>
          </div>

          <ul
            style={{ viewTransitionName: "page-content" }}
            className="w-full border-t border-border/60 divide-y divide-border/60"
          >
            {SKILLS_DATA.map((skill) => {
              const rawPath = skill.rawUrl?.startsWith(SITE_URL)
                ? skill.rawUrl.slice(SITE_URL.length)
                : skill.rawUrl;

              return (
                <li key={skill.name}>
                  <ScrollSettle className="py-5 sm:py-6 flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <a
                        href={skill.href}
                        target={skill.external ? "_blank" : undefined}
                        rel={skill.external ? "noopener noreferrer" : undefined}
                        className={`${cooper.className} inline-block text-xl sm:text-2xl md:text-[26px] font-normal tracking-tight text-foreground hover:text-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs`}
                      >
                        {skill.name}
                      </a>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-[62ch] font-sans">
                        {skill.description}
                      </p>
                      {(skill.installCommand || rawPath) && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-mono text-muted-foreground">
                          {skill.installCommand && (
                            <code className="text-foreground/80">
                              {skill.installCommand}
                            </code>
                          )}
                          {rawPath && (
                            <a
                              href={rawPath}
                              className="underline underline-offset-4 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                            >
                              SKILL.md
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <a
                      href={skill.href}
                      target={skill.external ? "_blank" : undefined}
                      rel={skill.external ? "noopener noreferrer" : undefined}
                      aria-hidden="true"
                      tabIndex={-1}
                      className="text-base sm:text-lg text-muted-foreground hover:text-foreground transition-all duration-200 shrink-0 pt-1"
                    >
                      ↗
                    </a>
                  </ScrollSettle>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { BrandFlower } from "@/components/BrandFlower";
import { SiteFooter } from "@/components/SiteFooter";
import { Card } from "@/components/ui/card";
import { ScrollSettle } from "@/components/ScrollSettle";
import { PLAYGROUND_EXPERIMENTS } from "@/app/playground/experiments";
import { ArrowUpRight, Judge as Gavel, Hierarchy as GitBranch, Layers, Sparkles, Sun, Text as Type } from "reicon-react";

export const metadata: Metadata = {
  title: "Side Projects & Playground — kohl.design",
  description: "Personal experiments, interactive prototypes, design tools, and open-source software.",
};

const PROJECTS = [
  {
    title: "kohl.design",
    meta: "Design system",
    description:
      "The components, tokens, and themes powering this site, built on Tailwind v4 and shadcn/ui.",
    href: "/design-system",
    external: false,
  },
  {
    title: "Köhlisar",
    meta: "Calorie & recipe app",
    description:
      "Calorie tracking, meal sharing, and collaborative recipe collections.",
    href: "https://kohlisar.vercel.app/",
    external: true,
    icon: "/logos/kohlisar-icon.svg",
  },
  {
    title: "Kohlala",
    meta: "Baby & sleep tracker",
    description:
      "Simple nap, feed, and daily routine tracking for parents.",
    href: "https://nanny-agent-dun.vercel.app/",
    external: true,
    icon: "/logos/kohlala-icon.svg",
  },
  {
    title: "Kohlio",
    meta: "Kids’ quotes & memories",
    description:
      "Save and revisit the funny things your kids say and little memories worth keeping.",
    href: "https://kohl-quotes.vercel.app/",
    external: true,
    icon: "/logos/kohlio-icon.svg",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-6 sm:pb-8 md:pb-12 lg:pb-14">
        {/* Main Content Area */}
        <div className="my-auto py-10 sm:py-16 w-full max-w-5xl mx-auto space-y-10 sm:space-y-14">
          <div className="space-y-4">
            <h1
              style={{ viewTransitionName: "page-title-projects" }}
              className={`${cooper.className} w-fit text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-pine-800 dark:text-crimson-100 transition-colors duration-300`}
            >
              Side Projects
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-pine-700/80 dark:text-pine-200/80 leading-relaxed font-sans">
              Small tools, experiments, and things I’m building on the side.
            </p>
          </div>

          {/* Projects & Tools */}
          <section style={{ viewTransitionName: "page-content" }} className="space-y-4">
            <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
              Projects
            </h2>
            <div className="border-t border-pine-800/10 dark:border-[#3B7D6F]/25 divide-y divide-pine-800/10 dark:divide-[#3B7D6F]/25">
              {PROJECTS.map((project) => {
                const content = (
                  <>
                    <div className="flex items-start gap-4">
                      {project.icon ? (
                        <img
                          src={project.icon}
                          alt=""
                          className="size-10 rounded-xl object-cover shrink-0 mt-0.5 border border-border/50 shadow-2xs"
                        />
                      ) : (
                        <div className="size-10 rounded-xl bg-white dark:bg-[#01201a] border border-border/50 shadow-2xs flex items-center justify-center shrink-0 mt-0.5">
                          <BrandFlower className="size-7 text-pine-700 dark:text-[#FCD3D6]" />
                        </div>
                      )}
                      <div className="space-y-1.5">
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <h3 className={`${cooper.className} text-xl sm:text-2xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#FCD3D6] transition-colors`}>
                            {project.title}
                          </h3>
                          <span className="font-mono text-xs text-muted-foreground">
                            {project.meta}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary dark:group-hover:text-[#A8E3D2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1.5" />
                  </>
                );

                const rowClassName =
                  "group flex items-start justify-between gap-4 py-6 sm:py-7 hover:pl-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

                return project.external ? (
                  <ScrollSettle key={project.title}>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowClassName}
                    >
                      {content}
                    </a>
                  </ScrollSettle>
                ) : (
                  <ScrollSettle key={project.title}>
                    <Link href={project.href} className={rowClassName}>
                      {content}
                    </Link>
                  </ScrollSettle>
                );
              })}
            </div>
          </section>

          {/* Playground Experiments */}
          <section className="space-y-4">
            <ScrollSettle>
              <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
                Playground
              </h2>
            </ScrollSettle>
            <Card variant="default" className="p-0 overflow-hidden gap-0">
              <div className="divide-y divide-border/60">
                {PLAYGROUND_EXPERIMENTS.map((experiment) => (
                  <ScrollSettle key={experiment.slug}>
                    <Link
                      href={experiment.href}
                      className="group flex items-start justify-between gap-4 p-5 sm:p-6 transition-colors hover:bg-pine-50/50 dark:hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-start gap-4">
                        <div className="size-10 rounded-xl bg-background border border-border/70 dark:border-pine-400/25 shadow-2xs flex items-center justify-center shrink-0 mt-0.5 text-emblem">
                          {experiment.slug === "paper-lantern" ? (
                            <Sun className="size-5 stroke-[1.5]" />
                          ) : experiment.slug === "shaders" ? (
                            <Sparkles className="size-5 stroke-[1.5]" />
                          ) : experiment.slug === "type-sandbox" ? (
                            <Type className="size-5 stroke-[1.5]" />
                          ) : experiment.slug === "branching-critique" ? (
                            <GitBranch className="size-5 stroke-[1.5]" />
                          ) : experiment.slug === "research-artifacts" ? (
                            <Layers className="size-5 stroke-[1.5]" />
                          ) : (
                            <Gavel className="size-5 stroke-[1.5]" />
                          )}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <span className="text-base font-semibold text-foreground group-hover:text-primary dark:group-hover:text-emblem transition-colors">
                              {experiment.title}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {experiment.status}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                            {experiment.summary}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </ScrollSettle>
                ))}
              </div>
            </Card>
          </section>
        </div>

      </main>
      <SiteFooter />
    </div>
  );
}

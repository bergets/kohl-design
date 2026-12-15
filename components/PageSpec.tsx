"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cooper } from "@/app/fonts";
import { BrandFlower } from "@/components/BrandFlower";
import { HeroSpec } from "@/components/HeroSpec";
import { SignatureStamp } from "@/components/HomePersonalTouches";
import {
  EndorsementSwitcher,
  type Endorsement,
} from "@/components/EndorsementSwitcher";
import { PetalCatchControl } from "@/components/PetalCatchGame";
import { TransitionLink } from "@/components/TransitionLink";
import { Icon } from "@/components/ui/icon";
import {
  HandArrow,
  HandAsterisk,
  HandCheck,
  HandCircle,
  HandNote,
  HandUnderline,
} from "@/components/SpecAnnotations";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface SpecChapterItem {
  title: string;
  subtitle: string;
  href: string;
  transitionName?: string;
}

export interface SpecNoteItem {
  title: string;
  date: string;
  href: string;
  transitionName?: string;
}

interface PageSpecProps {
  notes: SpecNoteItem[];
  chapters: SpecChapterItem[];
  endorsements: Endorsement[];
  isPetalGameActive: boolean;
  petalScore: number;
  petalTimeLeft: number;
  petalCompleted: boolean;
  onStartPetalGame: () => void;
  onStopPetalGame: () => void;
}

export function PageSpec({
  notes,
  chapters,
  endorsements,
  isPetalGameActive,
  petalScore,
  petalTimeLeft,
  petalCompleted,
  onStartPetalGame,
  onStopPetalGame,
}: PageSpecProps) {
  return (
    <div className="relative w-full min-h-dvh bg-background text-foreground dark:bg-[#011D18] dark:text-[#F2F7F5]">
      {/* Adaptive full-page blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 dark:hidden"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0, 82, 67, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 82, 67, 0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden dark:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(138, 208, 190, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(138, 208, 190, 0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        {/* 01. HERO PLATE */}
        <HeroSpec
          isPlaying={isPetalGameActive}
          onPlay={() => (isPetalGameActive ? onStopPetalGame() : onStartPetalGame())}
        />

        {/* 02. LETTER */}
        <section
          id="intro"
          className="w-full py-20 sm:py-24 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-dashed border-pine-700/20 dark:border-[#8AD0BE]/25"
        >
          <div className="w-full max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] text-pine-700/75 dark:text-[#8AD0BE]/75">
              <span>02 · LETTER</span>
              <span>MAX-W-2XL · 62CH MEASURE</span>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-dashed border-pine-700/25 dark:border-[#8AD0BE]/30 bg-white/75 dark:bg-[#011612]/65 p-6 sm:p-8 space-y-6 backdrop-blur-xs">
              <Tabs defaultValue="bio" className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-base sm:text-lg font-medium text-pine-900 dark:text-white">
                      Henrik Köhl
                    </h2>
                    <p className="font-mono text-xs text-pine-700/70 dark:text-[#8AD0BE]/70">
                      Updated Nov 2026
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="hidden sm:flex items-center gap-1">
                      <HandNote rotate={-2}>2 lenses</HandNote>
                      <HandArrow direction="right" className="w-6 h-3.5" delay={0.3} />
                    </div>
                    <TabsList variant="tactile" size="sm">
                      <TabsTrigger value="bio">Bio</TabsTrigger>
                      <TabsTrigger value="work">How I work</TabsTrigger>
                    </TabsList>
                  </div>
                </div>

                <TabsContent
                  value="bio"
                  className="space-y-5 text-base sm:text-[17px] leading-relaxed text-pine-900/90 dark:text-[#E2F1EC]/90 max-w-[62ch] mt-0"
                >
                  <p>
                    I live in Stockholm with my family and lead design for core scheduling at{" "}
                    <a
                      href="https://www.quinyx.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      Quinyx
                    </a>
                    .
                  </p>

                  <p>
                    Before that, I spent six years at{" "}
                    <Link
                      href="/work"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      Aditro
                    </Link>{" "}
                    (acquired by{" "}
                    <a
                      href="https://www.sdworx.com/en-en/aditro"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      SD Worx
                    </a>
                    ) working to improve mobile HR services for its{" "}
                    <span className="relative inline-block">
                      500,000
                      <HandCircle delay={0.35} />
                    </span>{" "}
                    users, and worked at agencies on products for MediaTek, Libero, Vera &amp; John, and Nordnet.
                  </p>

                  <p>
                    Outside of work, I build tools like{" "}
                    <a
                      href="https://kohlisar.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      Köhlisar
                    </a>
                    ,{" "}
                    <a
                      href="https://nanny-agent-dun.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      Kohlala
                    </a>
                    ,{" "}
                    <a
                      href="https://kohl-quotes.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      Kohlio
                    </a>
                    , and{" "}
                    <Link
                      href="/design-system"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      kohl.design
                    </Link>
                    . Find me on{" "}
                    <a
                      href="https://linkedin.com/in/henrikkohl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      LinkedIn
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://github.com/bergets"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      GitHub
                    </a>
                    .
                  </p>
                </TabsContent>

                <TabsContent
                  value="work"
                  className="space-y-5 text-base sm:text-[17px] leading-relaxed text-pine-900/90 dark:text-[#E2F1EC]/90 max-w-[62ch] mt-0"
                >
                  <p>
                    I care about calm, legible software that respects people&apos;s attention and earns every pixel on screen.
                  </p>
                  <p>
                    I loop between framing the problem and testing it in sketches, frames, or running code — because layout, focus, and motion only tell the truth once they&apos;re live.
                  </p>
                  <p>
                    Lately I&apos;ve been exploring{" "}
                    <Link
                      href="/notes/compound-design"
                      className="relative inline-block underline underline-offset-4 decoration-pine-500/45 dark:decoration-[#8AD0BE]/45 hover:decoration-foreground transition-colors"
                    >
                      compound design
                      <HandUnderline className="-mt-1 h-2.5" delay={0.3} />
                    </Link>
                    : turning UI critiques into durable rules that humans and coding agents can build from.
                    <span className="hidden sm:inline-flex items-center gap-1 ml-2 align-middle">
                      <HandAsterisk className="size-3.5" delay={0.4} />
                      <HandNote rotate={-1.5}>the main thread</HandNote>
                    </span>
                  </p>
                </TabsContent>
              </Tabs>

              <SignatureStamp />
            </div>
          </div>
        </section>

        {/* 03. ENDORSEMENTS */}
        <section
          aria-label="Endorsements"
          className="w-full py-16 sm:py-20 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-dashed border-pine-700/20 dark:border-[#8AD0BE]/25"
        >
          <div className="w-full max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] text-pine-700/75 dark:text-[#8AD0BE]/75">
              <span>03 · ENDORSEMENTS</span>
              <span className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1">
                  <HandCheck className="size-3.5" delay={0.35} />
                  <HandNote rotate={-2}>real quotes</HandNote>
                </span>
                <span>ARIA-LIVE POLITE</span>
              </span>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-dashed border-pine-700/25 dark:border-[#8AD0BE]/30 bg-white/75 dark:bg-[#011612]/65 p-6 sm:p-8 backdrop-blur-xs">
              <EndorsementSwitcher endorsements={endorsements} />
            </div>
          </div>
        </section>

        {/* 04. NOTES & 05. DIRECTORY */}
        <section
          id="realms"
          className="w-full py-20 sm:py-24 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-dashed border-pine-700/20 dark:border-[#8AD0BE]/25 space-y-16 sm:space-y-20"
        >
          <div className="w-full max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] text-pine-700/75 dark:text-[#8AD0BE]/75">
              <span>04 · NOTES</span>
              <span>{notes.length} ENTRIES · VIEW-TRANSITION</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
                Notes
              </h2>
              <div className="hidden sm:flex items-center gap-1.5">
                <HandArrow direction="left" className="w-8 h-4" delay={0.3} />
                <HandNote rotate={1.5}>short &amp; opinionated</HandNote>
              </div>
            </div>

            <div className="border-t border-dashed border-pine-700/25 dark:border-[#8AD0BE]/30 divide-y divide-dashed divide-pine-700/20 dark:divide-[#8AD0BE]/25">
              {notes.map((note) => (
                <TransitionLink
                  key={note.href}
                  href={note.href}
                  className="group flex items-baseline justify-between py-5 sm:py-6 gap-4 hover:pl-2 transition-all duration-200"
                >
                  <div className="space-y-1">
                    <h3
                      style={
                        note.transitionName
                          ? { viewTransitionName: note.transitionName }
                          : undefined
                      }
                      className={`${cooper.className} w-fit text-xl sm:text-2xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#FCD3D6] transition-colors`}
                    >
                      {note.title}
                    </h3>
                    <span className="block font-mono text-[10px] text-pine-700/60 dark:text-[#8AD0BE]/60">
                      {note.href}
                    </span>
                  </div>

                  <span className="shrink-0 font-mono text-xs text-pine-700 dark:text-[#8AD0BE]">
                    {note.date}
                  </span>
                </TransitionLink>
              ))}
            </div>
          </div>

          <div className="w-full max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] text-pine-700/75 dark:text-[#8AD0BE]/75">
              <span>05 · DIRECTORY</span>
              <span>{chapters.length} ROUTES</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
                More
              </h2>
              <div className="hidden sm:flex items-center gap-1.5">
                <HandArrow direction="left" className="w-8 h-4" delay={0.3} />
                <HandNote rotate={-1.5}>tools &amp; experiments</HandNote>
              </div>
            </div>

            <div className="border-t border-dashed border-pine-700/25 dark:border-[#8AD0BE]/30 divide-y divide-dashed divide-pine-700/20 dark:divide-[#8AD0BE]/25">
              {chapters.map((item) => (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between py-5 sm:py-6 gap-4 hover:pl-2 transition-all duration-200"
                >
                  <div className="space-y-1">
                    <h3
                      style={
                        item.transitionName
                          ? { viewTransitionName: item.transitionName }
                          : undefined
                      }
                      className={`${cooper.className} w-fit text-xl sm:text-2xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#FCD3D6] transition-colors`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-pine-700/85 dark:text-[#A8E3D2]/85">
                      {item.subtitle}
                    </p>
                    <span className="block font-mono text-[10px] text-pine-700/60 dark:text-[#8AD0BE]/60">
                      {item.href}
                    </span>
                  </div>

                  <Icon
                    icon={ArrowUpRight}
                    className="shrink-0 text-pine-700 dark:text-[#8AD0BE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </TransitionLink>
              ))}
            </div>
          </div>
        </section>

        {/* 06. COLOPHON */}
        <footer className="w-full pt-12 pb-24 sm:py-16 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-dashed border-pine-700/20 dark:border-[#8AD0BE]/25 text-xs">
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <BrandFlower className="size-4 text-pine-700 dark:text-[#8AD0BE]" />
              <span className="font-mono text-pine-700/85 dark:text-[#8AD0BE]/85">
                06 · COLOPHON · Henrik Köhl · Stockholm
              </span>
            </div>

            <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium">
              <a
                href="https://linkedin.com/in/henrikkohl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pine-700 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/bergets"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pine-700 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="/llms.txt"
                className="font-mono text-pine-700/80 dark:text-[#8AD0BE]/80 hover:text-primary dark:hover:text-white transition-colors"
              >
                llms.txt
              </a>
              {!isPetalGameActive && (
                <div className="inline-flex items-center gap-1.5">
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <HandNote rotate={-2}>mini game</HandNote>
                    <HandArrow direction="right" className="w-5 h-3" delay={0.35} />
                  </span>
                  <PetalCatchControl
                    isActive={isPetalGameActive}
                    score={petalScore}
                    timeLeft={petalTimeLeft}
                    completed={petalCompleted}
                    onStart={onStartPetalGame}
                    onStop={onStopPetalGame}
                  />
                </div>
              )}
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}

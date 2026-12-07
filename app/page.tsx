"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cooper } from "./fonts";
import { SiteHeader } from "@/components/SiteHeader";
import BackgroundShader from "@/components/BackgroundShader";
import { BrandFlower } from "@/components/BrandFlower";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  SignatureStamp,
  StockholmHorizon,
} from "@/components/HomePersonalTouches";
import { SpeakText } from "@/components/SpeakText";
import {
  usePetalCatchGame,
  PetalCatchOverlay,
  PetalCatchControl,
} from "@/components/PetalCatchGame";
import { TransitionLink } from "@/components/TransitionLink";
import {
  EndorsementSwitcher,
  type Endorsement,
} from "@/components/EndorsementSwitcher";
import { ArrowUpRight } from "lucide-react";

interface ChapterItem {
  title: string;
  subtitle: string;
  href: string;
  transitionName?: string;
}

const DIRECTORY_CHAPTERS: ChapterItem[] = [
  {
    title: "Side Projects",
    subtitle: "Small tools, experiments, and the design system",
    href: "/projects",
    transitionName: "page-title-projects",
  },
  {
    title: "Skills",
    subtitle: "Prompts and workflows I use with coding agents",
    href: "/skills",
    transitionName: "page-title-skills",
  },
  {
    title: "Work",
    subtitle: "Selected product design work and case studies",
    href: "/work",
    transitionName: "page-title-work",
  },
  {
    title: "About",
    subtitle: "Who I am, what I use, and how this site is built",
    href: "/about",
    transitionName: "page-title-about",
  },
];

interface HomeNoteItem {
  title: string;
  date: string;
  href: string;
  transitionName: string;
}

const HOME_NOTES: HomeNoteItem[] = [
  {
    title: "Visualise Research",
    date: "Nov 25, 2026",
    href: "/notes/visualizing-research",
    transitionName: "note-title-visualizing-research",
  },
  {
    title: "The Canvas and the Harness",
    date: "Nov 24, 2026",
    href: "/notes/canvas-and-harness",
    transitionName: "note-title-canvas-and-harness",
  },
  {
    title: "Type Scale Modes",
    date: "Nov 23, 2026",
    href: "/notes/type-scale-modes",
    transitionName: "note-title-type-scale-modes",
  },
  {
    title: "Compound Design",
    date: "Nov 22, 2026",
    href: "/notes/compound-design",
    transitionName: "note-title-compound-design",
  },
];

const ENDORSEMENTS: Endorsement[] = [
  {
    highlight: "I’m a better Product Manager for having him on my team.",
    body: "He’s one of those few people that go the extra mile, not because he wants to advance his career, but because he takes his craft so seriously and truly wants to make a difference. While advocating for best practices around user research and design, he remains very pragmatic when exploring solutions.",
    name: "Oscar Combes",
    role: "Senior Product Manager, B2B HR Tech",
  },
];

export default function Home() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const petalGame = usePetalCatchGame();

  return (
    <div ref={containerRef} className="relative z-10 w-full min-h-dvh flex flex-col">
      <SiteHeader
        position="fixed"
        topBarSlot={
          petalGame.isActive && !petalGame.completed ? (
            <div
              aria-hidden="true"
              style={{
                width: `${(petalGame.timeLeft / petalGame.duration) * 100}%`,
              }}
              className="pointer-events-none fixed top-0 left-0 z-50 h-[2px] bg-primary/80 dark:bg-[#8AD0BE]/85 transition-[width] duration-75 ease-linear"
            />
          ) : null
        }
        centerSlot={
          petalGame.isActive && !petalGame.completed ? (
            <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-pine-700 dark:text-[#A8E3D2] tabular-nums">
              {String(petalGame.score).padStart(2, "0")} · {Math.ceil(petalGame.timeLeft)}s
            </span>
          ) : null
        }
        rightSlot={
          petalGame.isActive && !petalGame.completed ? (
            <button
              type="button"
              onClick={petalGame.stop}
              className="inline-flex items-center justify-center h-10 px-3.5 rounded-[var(--radius)] border border-border/80 dark:border-[#3B7D6F]/60 bg-white/70 dark:bg-black/30 hover:bg-white dark:hover:bg-black/50 backdrop-blur-sm text-sm font-medium text-pine-900 dark:text-[#FCD3D6] hover:text-primary dark:hover:text-white transition-all duration-200 cursor-pointer active:scale-95 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Stop
            </button>
          ) : undefined
        }
      />

      <main className="flex-1">

      {/* 
        ========================================================================
        1. HERO SECTION: EXCEED EXPECTATIONS & CTA (WITH SHADER BACKGROUND)
        ========================================================================
      */}
      <div className="relative overflow-hidden">
        <BackgroundShader />
        <PetalCatchOverlay
          isActive={petalGame.isActive}
          completed={petalGame.completed}
          onCatch={petalGame.handleCatch}
        />

        <section className="pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 w-full px-6 sm:px-8 md:px-12 lg:px-14 relative">
          {/* Hero Headline & CTA */}
          <div className="w-full relative z-10 max-w-5xl mx-auto">
            <AnimatePresence mode="wait" initial={false}>
              {petalGame.completed ? (
                <motion.div
                  key="hero-completed"
                  role="status"
                  aria-live="polite"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12, filter: "blur(4px)" }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, filter: "blur(0px)" }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5 sm:space-y-6 text-center flex flex-col items-center max-w-2xl mx-auto"
                >
                  <h1
                    className={`${cooper.className} text-4xl sm:text-5xl md:text-6xl leading-[1.04] font-normal tracking-tight text-pine-900 dark:text-white text-balance`}
                  >
                    Care is visible.
                  </h1>

                  <div className="space-y-6 max-w-lg mx-auto">
                    <p className="text-base sm:text-lg leading-relaxed text-pine-800/90 dark:text-[#A8E3D2] text-pretty">
                      Details build trust.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <Button asChild size="default" variant="default">
                        <a
                          href="https://linkedin.com/in/henrikkohl"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Say hi on LinkedIn
                          <Icon icon={ArrowUpRight} />
                        </a>
                      </Button>
                      <Button
                        type="button"
                        size="default"
                        variant="secondary"
                        onClick={petalGame.start}
                      >
                        Play again
                      </Button>
                      <Button
                        type="button"
                        size="default"
                        variant="outline"
                        onClick={petalGame.stop}
                      >
                        Done
                      </Button>
                      <span className="font-mono text-xs text-pine-700/80 dark:text-[#8AD0BE]/80 tabular-nums">
                        {petalGame.score} caught
                        {petalGame.bestScore !== null
                          ? petalGame.isNewBest
                            ? " · New best"
                            : ` · Best ${petalGame.bestScore}`
                          : ""}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="hero-default"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5 sm:space-y-6 text-center flex flex-col items-center max-w-2xl mx-auto"
                >
                  <h1
                    className={`${cooper.className} text-4xl sm:text-5xl md:text-6xl leading-[1.04] font-normal tracking-tight text-pine-900 dark:text-white transition-colors duration-300 text-balance`}
                  >
                    <SpeakText
                      text="Exceed expectations."
                      emphasis={["expectations"]}
                      delay={0.1}
                    />
                  </h1>

                  <div className="space-y-7 max-w-lg mx-auto">
                    <p className="text-base sm:text-lg leading-relaxed text-pine-800/90 dark:text-[#A8E3D2] text-pretty">
                      <SpeakText text="It’s great business." delay={0.55} />{" "}
                      <span>
                        Turning messy workflows into calm, dependable software.
                      </span>
                    </p>
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? false
                          : { y: 12, opacity: 0, filter: "blur(4px)" }
                      }
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.45,
                        delay: shouldReduceMotion ? 0 : 0.92,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex justify-center"
                    >
                      <Button asChild variant="default" size="lg">
                        <a
                          href="https://linkedin.com/in/henrikkohl"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Say hi on LinkedIn
                          <Icon icon={ArrowUpRight} />
                        </a>
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Metadata Row: Petal Catch & Edition */}
          <div className="w-full max-w-5xl mx-auto relative z-10 flex items-center justify-between gap-4 pt-6 mt-14 sm:mt-20 border-t border-border/40 dark:border-pine-400/20">
            <div>
              {!petalGame.isActive && (
                <PetalCatchControl
                  isActive={petalGame.isActive}
                  score={petalGame.score}
                  timeLeft={petalGame.timeLeft}
                  completed={petalGame.completed}
                  onStart={petalGame.start}
                  onStop={petalGame.stop}
                />
              )}
            </div>

            <span className="hidden sm:inline whitespace-nowrap font-mono text-xs font-semibold tracking-[0.2em] uppercase text-pine-600 dark:text-[#8AD0BE] select-none">
              EDITION 2026 · STOCKHOLM
            </span>
          </div>
        </section>
      </div>

      {/* 
        ========================================================================
        2. ABOUT & WORK SUMMARY + PERSONAL MARGINALIA
        ========================================================================
      */}
      <section
        id="intro"
        className="w-full py-20 sm:py-28 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-border/70 dark:border-pine-400/20"
      >
        <div className="w-full max-w-5xl mx-auto">
          {/* Signed Editorial Letter with Tactile Perspectives */}
          <div className="max-w-xl space-y-6">
            <Tabs defaultValue="bio" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-medium text-pine-900 dark:text-white">
                    Henrik Köhl
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Updated Nov 2026
                  </p>
                </div>

                <TabsList variant="tactile" size="sm">
                  <TabsTrigger value="bio">Bio</TabsTrigger>
                  <TabsTrigger value="work">How I work</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent
                value="bio"
                className="space-y-5 text-base sm:text-[17px] leading-relaxed text-pine-900/90 dark:text-neutral-200 mt-0"
              >
                <p>
                  I live in Stockholm with my family and lead design for core scheduling at{" "}
                  <a
                    href="https://www.quinyx.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    Quinyx
                  </a>
                  .
                </p>

                <p>
                  Before that, I spent six years at{" "}
                  <Link
                    href="/work"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    Aditro
                  </Link>{" "}
                  (acquired by{" "}
                  <a
                    href="https://www.sdworx.com/en-en/aditro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    SD Worx
                  </a>
                  ) working to improve mobile HR services for its 500,000 users, and worked at agencies on products for MediaTek, Libero, Vera &amp; John, and Nordnet.
                </p>

                <p>
                  Outside of work, I build tools like{" "}
                  <a
                    href="https://kohlisar.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    Köhlisar
                  </a>
                  ,{" "}
                  <a
                    href="https://nanny-agent-dun.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    Kohlala
                  </a>
                  , and{" "}
                  <Link
                    href="/design-system"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    kohl.design
                  </Link>
                  . Find me on{" "}
                  <a
                    href="https://linkedin.com/in/henrikkohl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    LinkedIn
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://github.com/bergets"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    GitHub
                  </a>
                  .
                </p>
              </TabsContent>

              <TabsContent
                value="work"
                className="space-y-5 text-base sm:text-[17px] leading-relaxed text-pine-900/90 dark:text-neutral-200 mt-0"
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
                    className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                  >
                    compound design
                  </Link>
                  : turning UI critiques into durable rules that humans and coding agents can build from.
                </p>
              </TabsContent>
            </Tabs>

            <SignatureStamp />
          </div>
        </div>
      </section>

      {/* 
        ========================================================================
        2b. ENDORSEMENTS
        ========================================================================
      */}
      <section
        aria-label="Endorsements"
        className="w-full py-16 sm:py-24 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-border/70 dark:border-pine-400/20"
      >
        <div className="w-full max-w-5xl mx-auto">
          <EndorsementSwitcher endorsements={ENDORSEMENTS} />
        </div>
      </section>

      {/* 
        ========================================================================
        3. REALMS & SITE DIRECTORY (SCANDINAVIAN TYPOGRAPHIC TABLE)
        ========================================================================
      */}
      <section
        id="realms"
        className="w-full py-20 sm:py-28 px-6 sm:px-8 md:px-12 lg:px-14 bg-pine-50/20 dark:bg-[#011612]/30 backdrop-blur-xs border-t border-border/70 dark:border-pine-400/20 space-y-16 sm:space-y-20"
      >
        <div className="w-full max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
              Notes
            </h2>
          </div>

          <div className="border-t border-border/80 dark:border-pine-500/30 divide-y divide-border/60 dark:divide-pine-500/20">
            {HOME_NOTES.map((note) => (
              <TransitionLink
                key={note.href}
                href={note.href}
                className="group flex items-baseline justify-between py-5 sm:py-6 gap-4 hover:pl-2 transition-all duration-200"
              >
                <h3
                  style={{ viewTransitionName: note.transitionName }}
                  className={`${cooper.className} w-fit text-xl sm:text-2xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-pine-200 transition-colors`}
                >
                  {note.title}
                </h3>

                <span className="shrink-0 font-mono text-xs text-pine-600 dark:text-[#8AD0BE]">
                  {note.date}
                </span>
              </TransitionLink>
            ))}
          </div>
        </div>

        <div className="w-full max-w-5xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
              More
            </h2>
          </div>

          <div className="border-t border-border/80 dark:border-pine-500/30 divide-y divide-border/60 dark:divide-pine-500/20">
            {DIRECTORY_CHAPTERS.map((item) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between py-5 sm:py-6 gap-4 hover:pl-2 transition-all duration-200"
              >
                <div>
                  <h3
                    style={
                      item.transitionName
                        ? { viewTransitionName: item.transitionName }
                        : undefined
                    }
                    className={`${cooper.className} w-fit text-xl sm:text-2xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-pine-200 transition-colors`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-pine-700 dark:text-[#8AD0BE] mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <Icon
                  icon={ArrowUpRight}
                  className="shrink-0 text-pine-600 dark:text-[#8AD0BE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>
      </main>

      {/* 
        ========================================================================
        3. FOOTER & COLOPHON
        ========================================================================
      */}
      <footer className="w-full py-10 sm:py-12 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-border/70 dark:border-pine-400/20 text-xs">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="max-w-sm">
            <StockholmHorizon />
          </div>

          <div className="pt-6 border-t border-border/60 dark:border-pine-400/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandFlower className="size-4 text-pine-600 dark:text-[#8AD0BE]" />
              <span className="font-mono text-pine-600 dark:text-[#6FB4A3]">
                kohl.design · Henrik Köhl · Stockholm, Sweden
              </span>
            </div>

            <nav aria-label="Site navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium">
              <Link
                href="/work"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                Work
              </Link>
              <Link
                href="/projects"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                Projects
              </Link>
              <Link
                href="/skills"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                Skills
              </Link>
              <Link
                href="/notes"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                Notes
              </Link>
              <Link
                href="/about"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="/design-system"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                Design System
              </Link>
              <a
                href="/llms.txt"
                className="font-mono text-pine-600/80 dark:text-[#8AD0BE]/80 hover:text-primary dark:hover:text-white transition-colors"
              >
                llms.txt
              </a>
              <a
                href="https://linkedin.com/in/henrikkohl"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-pine-900 dark:text-white hover:underline transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/bergets"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pine-600 dark:text-[#8AD0BE] hover:text-primary dark:hover:text-white transition-colors"
              >
                GitHub ↗
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

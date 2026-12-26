"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cooper } from "./fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { ExploreSheet } from "@/components/ExploreSheet";
import { BrandFlower } from "@/components/BrandFlower";
import { ShaderBrandFlower } from "@/components/ShaderBrandFlower";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { SignatureStamp } from "@/components/HomePersonalTouches";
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
import { ScrollSettle } from "@/components/ScrollSettle";
import { HomeCanvas } from "@/components/HomeCanvas";
import { PageSpec } from "@/components/PageSpec";
import { playTactileClick } from "@/lib/tactile-sound";
import { ArrowUpRight, AlignLeft, Layers, Grid as LayoutGrid } from "reicon-react";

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
  transitionName?: string;
}

const HOME_NOTES: HomeNoteItem[] = [
  {
    title: "Software as a Worldview",
    date: "Dec 12, 2026",
    href: "/notes/software-as-a-worldview",
    transitionName: "note-title-software-as-a-worldview",
  },
  {
    title: "Prune Mercilessly",
    date: "Dec 11, 2026",
    href: "/notes/prune-mercilessly",
    transitionName: "note-title-prune-mercilessly",
  },
  {
    title: "Optimize for Now",
    date: "Dec 4, 2026",
    href: "/notes/optimize-for-now",
    transitionName: "note-title-optimize-for-now",
  },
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
  const [viewMode, setViewMode] = React.useState<"read" | "canvas" | "spec">("read");

  const desktopModeSwitcher = (
    <Tabs
      value={viewMode}
      onValueChange={(value) => {
        playTactileClick();
        setViewMode(value as "read" | "canvas" | "spec");
      }}
    >
      <TabsList
        variant="tactile"
        size="default"
        className="min-h-[44px] rounded-full bg-background/75 dark:bg-card/75 backdrop-blur-md border border-border/60 dark:border-[#3B7D6F]/50 shadow-lg p-1"
      >
        <TabsTrigger value="read" className="rounded-full px-4">
          Read
        </TabsTrigger>
        <TabsTrigger value="canvas" className="rounded-full px-4">
          Canvas
        </TabsTrigger>
        <TabsTrigger value="spec" className="rounded-full px-4">
          Spec
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );

  const nextMobileMode =
    viewMode === "read" ? "canvas" : viewMode === "canvas" ? "spec" : "read";

  const mobileModeToggle = (
    <Button
      type="button"
      variant="tactile"
      size="icon-lg"
      shape="pill"
      onClick={() => {
        playTactileClick();
        setViewMode(nextMobileMode);
      }}
      aria-label={`Switch to ${nextMobileMode} mode`}
      className="min-h-[44px] min-w-[44px] bg-background/70 dark:bg-card/70 backdrop-blur-md border border-border/60 dark:border-[#3B7D6F]/50 shadow-lg text-pine-900 dark:text-emblem hover:text-primary dark:hover:text-white overflow-hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={viewMode}
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, filter: "blur(6px)", scale: 0.82 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, filter: "blur(0px)", scale: 1 }
          }
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, filter: "blur(6px)", scale: 0.82 }
          }
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="inline-flex items-center justify-center"
        >
          <Icon
            icon={
              viewMode === "read"
                ? LayoutGrid
                : viewMode === "canvas"
                ? Layers
                : AlignLeft
            }
          />
        </motion.span>
      </AnimatePresence>
    </Button>
  );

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
          ) : (
            <ExploreSheet mobileDockLeading={mobileModeToggle} />
          )
        }
      />

      {!petalGame.isActive && (
        <div className="hidden sm:flex fixed bottom-6 left-6 md:left-12 lg:left-14 z-40">
          {desktopModeSwitcher}
        </div>
      )}

      {viewMode === "canvas" ? (
        <main className="relative flex-1">
          <PetalCatchOverlay
            isActive={petalGame.isActive}
            completed={petalGame.completed}
            onCatch={petalGame.handleCatch}
          />
          <HomeCanvas
            notes={HOME_NOTES}
            chapters={DIRECTORY_CHAPTERS}
            endorsements={ENDORSEMENTS}
            isPetalGameActive={petalGame.isActive}
            onTogglePetalGame={() =>
              petalGame.isActive ? petalGame.stop() : petalGame.start()
            }
          />
        </main>
      ) : viewMode === "spec" && !petalGame.completed ? (
        <main className="relative flex-1">
          <PetalCatchOverlay
            isActive={petalGame.isActive}
            completed={petalGame.completed}
            onCatch={petalGame.handleCatch}
          />
          <PageSpec
            notes={HOME_NOTES}
            chapters={DIRECTORY_CHAPTERS}
            endorsements={ENDORSEMENTS}
            isPetalGameActive={petalGame.isActive}
            petalScore={petalGame.score}
            petalTimeLeft={petalGame.timeLeft}
            petalCompleted={petalGame.completed}
            onStartPetalGame={petalGame.start}
            onStopPetalGame={petalGame.stop}
          />
        </main>
      ) : (
      <>
      <main className="flex-1">

      {/* 
        ========================================================================
        1. HERO SECTION: EXCEED EXPECTATIONS & CTA (WITH SHADER BACKGROUND)
        ========================================================================
      */}
      <div className="relative overflow-hidden">
        <PetalCatchOverlay
          isActive={petalGame.isActive}
          completed={petalGame.completed}
          onCatch={petalGame.handleCatch}
        />

        <section className="min-h-dvh flex items-center justify-center py-24 sm:py-28 w-full px-6 sm:px-8 md:px-12 lg:px-14 relative">
          {/* Hero Headline & CTA */}
          <div className="w-full relative z-10 max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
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
                  <motion.button
                    type="button"
                    onClick={() => {
                      playTactileClick();
                      petalGame.start();
                    }}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24, mass: 0.6 }}
                    aria-label="Play leaf mini game again"
                    className="rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ShaderBrandFlower className="size-24 sm:size-28 md:size-32" />
                  </motion.button>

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
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5 sm:space-y-6 text-center flex flex-col items-center max-w-2xl mx-auto"
                >
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { scale: 0.92, opacity: 0, filter: "blur(4px)" }
                    }
                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.5,
                      delay: shouldReduceMotion ? 0 : 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => {
                        playTactileClick();
                        if (petalGame.isActive) {
                          petalGame.stop();
                        } else {
                          petalGame.start();
                        }
                      }}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24, mass: 0.6 }}
                      aria-label={petalGame.isActive ? "Stop leaf mini game" : "Start leaf mini game"}
                      aria-pressed={petalGame.isActive}
                      className="rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ShaderBrandFlower className="size-24 sm:size-28 md:size-32" />
                    </motion.button>
                  </motion.div>

                  <h1
                    className={`${cooper.className} text-4xl sm:text-5xl md:text-6xl leading-[1.04] font-normal tracking-tight text-pine-900 dark:text-white transition-colors duration-300 text-balance`}
                  >
                    <SpeakText
                      text="Exceed expectations"
                      emphasis={["expectations"]}
                      delay={0.1}
                    />
                    <br />
                    <SpeakText text="It’s great business" delay={0.55} />
                  </h1>

                  <div className="space-y-7 max-w-lg mx-auto">
                    <motion.p
                      initial={
                        shouldReduceMotion
                          ? false
                          : { y: 10, opacity: 0, filter: "blur(4px)" }
                      }
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.45,
                        delay: shouldReduceMotion ? 0 : 0.78,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="text-base sm:text-lg leading-relaxed text-pine-800/90 dark:text-[#A8E3D2] text-pretty"
                    >
                      Turning messy workflows into calm, dependable software, built with care.
                    </motion.p>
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
        <div className="w-full max-w-2xl mx-auto">
          {/* Signed Editorial Letter with Tactile Perspectives */}
          <div className="space-y-6">
            <Tabs defaultValue="bio" className="space-y-6">
              <ScrollSettle>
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
              </ScrollSettle>

              <TabsContent
                value="bio"
                className="space-y-5 text-base sm:text-[17px] leading-relaxed text-pine-900/90 dark:text-neutral-200 max-w-[62ch] mt-0"
              >
                <ScrollSettle>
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
                </ScrollSettle>

                <ScrollSettle>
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
                </ScrollSettle>

                <ScrollSettle>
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
                    ,{" "}
                    <a
                      href="https://kohl-quotes.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-pine-400/50 dark:decoration-[#8AD0BE]/40 hover:decoration-foreground transition-colors"
                    >
                      Kohlio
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
                </ScrollSettle>
              </TabsContent>

              <TabsContent
                value="work"
                className="space-y-5 text-base sm:text-[17px] leading-relaxed text-pine-900/90 dark:text-neutral-200 max-w-[62ch] mt-0"
              >
                <ScrollSettle>
                  <p>
                    I care about calm, legible software that respects people&apos;s attention and earns every pixel on screen.
                  </p>
                </ScrollSettle>
                <ScrollSettle>
                  <p>
                    I loop between framing the problem and testing it in sketches, frames, or running code — because layout, focus, and motion only tell the truth once they&apos;re live.
                  </p>
                </ScrollSettle>
                <ScrollSettle>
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
                </ScrollSettle>
              </TabsContent>
            </Tabs>

            <ScrollSettle>
              <SignatureStamp />
            </ScrollSettle>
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
        <ScrollSettle className="w-full max-w-2xl mx-auto">
          <EndorsementSwitcher endorsements={ENDORSEMENTS} />
        </ScrollSettle>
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
        <div className="w-full max-w-2xl mx-auto space-y-6">
          <ScrollSettle>
            <div className="flex items-center justify-between">
              <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
                Notes
              </h2>
            </div>
          </ScrollSettle>

          <div className="border-t border-border/80 dark:border-pine-500/30 divide-y divide-border/60 dark:divide-pine-500/20">
            {HOME_NOTES.map((note) => (
              <ScrollSettle key={note.href}>
                <TransitionLink
                  href={note.href}
                  className="group flex items-baseline justify-between py-5 sm:py-6 gap-4 hover:pl-2 transition-all duration-200"
                >
                  <h3
                    style={
                      note.transitionName
                        ? { viewTransitionName: note.transitionName }
                        : undefined
                    }
                    className={`${cooper.className} w-fit text-xl sm:text-2xl font-normal text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-pine-200 transition-colors`}
                  >
                    {note.title}
                  </h3>

                  <span className="shrink-0 font-mono text-xs text-pine-600 dark:text-[#8AD0BE]">
                    {note.date}
                  </span>
                </TransitionLink>
              </ScrollSettle>
            ))}
          </div>
        </div>

        <div className="w-full max-w-2xl mx-auto space-y-8">
          <ScrollSettle>
            <div className="flex items-center justify-between">
              <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
                More
              </h2>
            </div>
          </ScrollSettle>

          <div className="border-t border-border/80 dark:border-pine-500/30 divide-y divide-border/60 dark:divide-pine-500/20">
            {DIRECTORY_CHAPTERS.map((item) => (
              <ScrollSettle key={item.href}>
                <TransitionLink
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
              </ScrollSettle>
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
      <footer className="w-full pt-12 pb-24 sm:py-16 px-6 sm:px-8 md:px-12 lg:px-14 border-t border-border/70 dark:border-pine-400/20 text-xs">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandFlower className="size-4 text-pine-600 dark:text-[#8AD0BE]" />
            <span className="font-mono text-pine-600 dark:text-[#6FB4A3]">
              Henrik Köhl · Stockholm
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
              className="font-mono text-pine-600/80 dark:text-[#8AD0BE]/80 hover:text-primary dark:hover:text-white transition-colors"
            >
              llms.txt
            </a>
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
          </nav>
        </div>
      </footer>
      </>
      )}
    </div>
  );
}

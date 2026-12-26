"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, VolumeHigh as Volume2, VolumeX } from "reicon-react";
import { cooper } from "@/app/fonts";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  isTactileSoundEnabled,
  setTactileSoundEnabled,
  subscribeTactileSound,
  playTactileClick,
} from "@/lib/tactile-sound";

interface NavDestination {
  name: string;
  href: string;
  sub: string;
}

const DESTINATIONS: NavDestination[] = [
  {
    name: "Work",
    href: "/work",
    sub: "Past roles, teams, and product work",
  },
  {
    name: "Side Projects",
    href: "/projects",
    sub: "Experiments, playground, and the design system",
  },
  {
    name: "Skills",
    href: "/skills",
    sub: "Prompts and workflows for coding agents",
  },
  {
    name: "Notes",
    href: "/notes",
    sub: "Short posts and writing",
  },
  {
    name: "About",
    href: "/about",
    sub: "Bio, tools, and colophon",
  },
];

export function ExploreSheet({
  mobileDockLeading,
}: {
  mobileDockLeading?: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const [hoveredHref, setHoveredHref] = React.useState<string | null>(null);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const soundEnabled = React.useSyncExternalStore(
    subscribeTactileSound,
    isTactileSoundEnabled,
    () => true
  );

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setTactileSoundEnabled(next);
    if (next) {
      playTactileClick({ force: true });
    }
  };

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Detect mobile viewport for directional detached animation
  React.useEffect(() => {
    const mql = window.matchMedia("(max-width: 639px)");
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Close on route change & reset hover state
  React.useEffect(() => {
    setIsOpen(false);
    setHoveredHref(null);
  }, [pathname]);

  // Keyboard shortcut listener (Esc to close, ⌘K or 'e' to toggle)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input/textarea
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === "input" || activeTag === "textarea") return;

      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      } else if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key.toLowerCase() === "e" && !e.metaKey && !e.ctrlKey && !e.altKey && !isOpen)
      ) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Lock body scroll when drawer is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const activeOrHoveredHref =
    hoveredHref ?? DESTINATIONS.find((d) => d.href === pathname)?.href ?? null;

  return (
    <>
      {/* Desktop Tactile Trigger Button (in SiteHeader) */}
      <Button
        type="button"
        variant="tactile"
        size="lg"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-label="Open Explore Navigation"
        className={`hidden sm:inline-flex group px-3.5 text-pine-900 dark:text-emblem hover:text-primary dark:hover:text-white transition-opacity duration-150 ${
          isOpen ? "sm:opacity-0 sm:pointer-events-none" : ""
        }`}
      >
        Explore
      </Button>

      {/* Mobile Floating Bottom Trigger Pill */}
      {mounted && typeof document !== "undefined"
        ? createPortal(
            <div
              className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] inset-x-0 z-40 flex justify-center pointer-events-none sm:hidden transition-opacity duration-150 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="pointer-events-auto flex items-center gap-2.5">
                {mobileDockLeading}
                <Button
                  type="button"
                  variant="tactile"
                  size="lg"
                  shape="pill"
                  onClick={() => setIsOpen(true)}
                  aria-expanded={isOpen}
                  aria-label="Open Explore Navigation"
                  className="min-h-[44px] px-6 bg-background/70 dark:bg-card/70 backdrop-blur-md border border-border/60 dark:border-[#3B7D6F]/50 shadow-lg text-pine-900 dark:text-emblem hover:text-primary dark:hover:text-white"
                >
                  Explore
                </Button>
              </div>
            </div>,
            document.body
          )
        : null}

      {/* Drawer Overlay & Detached Island Panel (portaled to document.body) */}
      {mounted && typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-start sm:justify-end p-3 sm:pt-4 sm:pr-6 md:pr-12 lg:pr-14 sm:pb-6 sm:pl-6 pointer-events-none"
            role="dialog"
            aria-modal="true"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 dark:bg-black/55 backdrop-blur-xs cursor-pointer pointer-events-auto"
            />

            {/* Content-fitted Expanding Island Panel */}
            <motion.div
              style={{
                transformOrigin: isMobile ? "bottom center" : "top right",
              }}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : isMobile
                  ? { opacity: 0, scale: 0.92, y: 20 }
                  : { opacity: 0, scale: 0.28, y: -2, x: 2 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : isMobile
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 1, scale: 1, y: 0, x: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : isMobile
                  ? { opacity: 0, scale: 0.94, y: 16 }
                  : { opacity: 0, scale: 0.32, y: -2, x: 2 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.18, ease: "easeOut" }
                  : {
                      type: "spring",
                      damping: 30,
                      stiffness: 380,
                      mass: 0.72,
                    }
              }
              className="explore-sheet-panel pointer-events-auto relative z-10 w-full sm:w-auto sm:min-w-[340px] sm:max-w-[390px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)] flex flex-col p-5 sm:p-6 bg-white/95 dark:bg-[#011D18]/95 backdrop-blur-xl border border-border dark:border-[#3B7D6F]/50 shadow-2xl rounded-3xl sm:rounded-2xl overflow-y-auto"
            >
              {/* Header Row */}
              <div className="flex items-center justify-between px-3 pb-4 border-b border-pine-800/10 dark:border-[#3B7D6F]/30 shrink-0">
                <span className={`${cooper.className} text-2xl font-normal text-pine-900 dark:text-[#FCD3D6]`}>
                  Explore
                </span>

                <div className="flex items-center gap-1">
                  <ThemeToggle variant="ghost" />

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-lg"
                    onClick={handleToggleSound}
                    aria-pressed={soundEnabled}
                    aria-label={soundEnabled ? "Mute tactile sounds" : "Enable tactile sounds"}
                    title={soundEnabled ? "Tactile sound: On" : "Tactile sound: Off"}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {soundEnabled ? (
                      <Volume2 className="size-4 text-pine-900 dark:text-emblem" strokeWidth={1.5} />
                    ) : (
                      <VolumeX className="size-4" strokeWidth={1.5} />
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-lg"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="group text-pine-900 dark:text-emblem hover:text-primary dark:hover:text-white"
                  >
                    <X className="size-4 transition-transform group-hover:rotate-90" strokeWidth={1.5} />
                  </Button>
                </div>
              </div>

              {/* Navigation List */}
              <motion.nav
                className="py-3 space-y-0.5"
                aria-label="Explore Destinations"
                onMouseLeave={() => setHoveredHref(null)}
                initial={shouldReduceMotion ? undefined : "hidden"}
                animate={shouldReduceMotion ? undefined : "visible"}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.028,
                      delayChildren: 0.04,
                    },
                  },
                }}
              >
                {DESTINATIONS.map((dest) => {
                  const isActive = pathname === dest.href;
                  const isHighlighted = activeOrHoveredHref === dest.href;

                  return (
                    <motion.div
                      key={dest.href}
                      variants={
                        shouldReduceMotion
                          ? undefined
                          : {
                              hidden: { opacity: 0, y: 8 },
                              visible: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                  duration: 0.28,
                                  ease: [0.22, 1, 0.36, 1],
                                },
                              },
                            }
                      }
                    >
                      <Link
                        href={dest.href}
                        onClick={() => setIsOpen(false)}
                        onMouseEnter={() => setHoveredHref(dest.href)}
                        onFocus={() => setHoveredHref(dest.href)}
                        onBlur={() => setHoveredHref(null)}
                        className="group relative block w-full p-3 rounded-[var(--radius)] transition-colors duration-200"
                      >
                        {isHighlighted && (
                          <motion.div
                            layoutId="explore-nav-highlight"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0.12 }
                                : {
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 32,
                                    mass: 0.6,
                                  }
                            }
                            className={`absolute inset-0 rounded-[var(--radius)] border pointer-events-none ${
                              isActive
                                ? "bg-pine-50/90 dark:bg-[#A8E3D2]/12 border-primary/40 dark:border-[#A8E3D2]/40 shadow-2xs"
                                : "bg-pine-50/60 dark:bg-white/[0.05] border-border/60 dark:border-[#3B7D6F]/25"
                            }`}
                          />
                        )}

                        <div className="relative z-10 mb-0.5">
                          <span
                            className={`font-sans text-base font-medium tracking-[-0.01em] transition-colors ${
                              isActive
                                ? "text-primary dark:text-[#FCD3D6]"
                                : "text-pine-900 dark:text-white group-hover:text-primary dark:group-hover:text-[#FCD3D6]"
                            }`}
                          >
                            {dest.name}
                          </span>
                        </div>

                        <p className="relative z-10 text-xs text-muted-foreground dark:text-neutral-400 line-clamp-1">
                          {dest.sub}
                        </p>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.nav>

              {/* Footer Row */}
              <div className="pt-4 px-3 border-t border-pine-800/10 dark:border-[#3B7D6F]/30 text-xs shrink-0">
                <span className="text-muted-foreground font-mono text-[11px]">
                  kohl.design · 2026
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}

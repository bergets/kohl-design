"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, Volume2, VolumeX } from "lucide-react";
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

export function ExploreSheet() {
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
      {/* Tactile Trigger Button */}
      <Button
        type="button"
        variant="tactile"
        size="lg"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-label="Open Explore Navigation"
        className="group px-3.5 text-pine-900 dark:text-emblem hover:text-primary dark:hover:text-white"
      >
        Explore
      </Button>

      {/* Drawer Overlay & Detached Island Panel (portaled to document.body) */}
      {mounted && typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end p-3 sm:p-5 lg:p-6 pointer-events-none"
            role="dialog"
            aria-modal="true"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-xs cursor-pointer pointer-events-auto"
            />

            {/* Detached Floating Island Panel */}
            <motion.div
              style={{
                transformOrigin: isMobile
                  ? "bottom center"
                  : "calc(100% - 64px) 24px",
              }}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : isMobile
                  ? { opacity: 0, scale: 0.92, y: 20 }
                  : { opacity: 0, scale: 0.82, y: -10, x: 10 }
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
                  : { opacity: 0, scale: 0.86, y: -8, x: 8 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.2, ease: "easeOut" }
                  : {
                      type: "spring",
                      damping: 28,
                      stiffness: 320,
                      mass: 0.75,
                    }
              }
              className="explore-sheet-panel pointer-events-auto relative z-10 w-full sm:max-w-md lg:max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)] lg:max-h-[calc(100dvh-3rem)] sm:h-[calc(100dvh-2.5rem)] lg:h-[calc(100dvh-3rem)] flex flex-col justify-between p-6 sm:p-8 bg-white/95 dark:bg-[#011D18]/95 backdrop-blur-xl border border-border dark:border-[#3B7D6F]/50 shadow-2xl rounded-3xl sm:rounded-2xl lg:rounded-3xl overflow-y-auto"
            >
              {/* Header Row */}
              <div className="flex items-center justify-between px-4 pb-6 border-b border-pine-800/10 dark:border-[#3B7D6F]/30 shrink-0">
                <span className={`${cooper.className} text-3xl font-normal text-pine-900 dark:text-[#FCD3D6]`}>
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
                className="my-auto py-6 space-y-1.5"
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
                        className="group relative block w-full p-4 rounded-[var(--radius)] transition-colors duration-200"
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

                        <div className="relative z-10 mb-1">
                          <span
                            className={`${cooper.className} text-2xl font-normal tracking-tight transition-colors ${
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
              <div className="pt-6 px-4 border-t border-pine-800/10 dark:border-[#3B7D6F]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs shrink-0">
                <span className="text-muted-foreground font-mono text-[11px]">
                  kohl.design · 2026
                </span>

                <div className="flex items-center gap-4 text-muted-foreground">
                  <a
                    href="https://linkedin.com/in/henrikkohl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary dark:hover:text-[#A8E3D2] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://github.com/bergets"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary dark:hover:text-[#A8E3D2] transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <Link
                    href="/design-system"
                    onClick={() => setIsOpen(false)}
                    className="hover:text-primary dark:hover:text-[#A8E3D2] transition-colors"
                  >
                    Design System ↗
                  </Link>
                </div>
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

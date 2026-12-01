"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { BrandFlower } from "@/components/BrandFlower";
import { ExploreSheet } from "@/components/ExploreSheet";
import { TransitionLink } from "@/components/TransitionLink";
import { playTactileClick } from "@/lib/tactile-sound";

export function SiteHeader({
  className = "",
  position = "sticky",
}: {
  className?: string;
  position?: "sticky" | "fixed";
}) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [pulseCount, setPulseCount] = React.useState(0);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFlowerPress = () => {
    playTactileClick();
    setPulseCount((c) => c + 1);
    if (pathname === "/" && window.scrollY > 24) {
      window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`${position} top-0 left-0 right-0 z-50 w-full py-4 sm:py-5 ${className}`}
    >
      {/* Soft gradient mask backdrop:
          Only applied/visible when scrolling starts (isScrolled).
          Extends below the header with a vertical mask gradient so both blur and background
          dissolve gracefully into transparency. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -bottom-8 sm:-bottom-10 bg-background/80 dark:bg-background/85 backdrop-blur-md transition-opacity duration-300 [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)] ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative z-10 w-full px-6 sm:px-8 md:px-12 lg:px-14 flex items-center justify-between">
        <TransitionLink
          href="/"
          onClick={handleFlowerPress}
          className="relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="kohl.design home"
        >
          {/* Subtle botanical pulse ring on press */}
          {pulseCount > 0 && !shouldReduceMotion && (
            <motion.span
              key={pulseCount}
              aria-hidden="true"
              initial={{ scale: 0.75, opacity: 0.55 }}
              animate={{ scale: 1.55, opacity: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 rounded-full border border-emblem/50"
            />
          )}

          <motion.span
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: 8 }}
            whileTap={shouldReduceMotion ? { scale: 0.94 } : { scale: 0.88, rotate: -14 }}
            animate={
              pulseCount > 0 && !shouldReduceMotion
                ? { rotate: pulseCount * 45 }
                : undefined
            }
            transition={{
              type: "spring",
              stiffness: 440,
              damping: 22,
              mass: 0.65,
            }}
            className="inline-flex items-center justify-center"
          >
            <BrandFlower className="text-emblem size-10 sm:size-11 md:size-12" />
          </motion.span>
        </TransitionLink>
        <div className="flex items-center gap-3">
          <ExploreSheet />
        </div>
      </div>
    </header>
  );
}

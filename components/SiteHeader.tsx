"use client";

import * as React from "react";
import { BrandFlower } from "@/components/BrandFlower";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExploreSheet } from "@/components/ExploreSheet";
import { TransitionLink } from "@/components/TransitionLink";

export function SiteHeader({
  className = "",
  position = "sticky",
}: {
  className?: string;
  position?: "sticky" | "fixed";
}) {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
          className="inline-flex items-center group transition-transform duration-300 hover:scale-105"
          aria-label="kohl.design home"
        >
          <BrandFlower className="text-emblem size-10 sm:size-11 md:size-12" />
        </TransitionLink>
        <div className="flex items-center gap-3">
          <ExploreSheet />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

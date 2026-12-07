"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cooper } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export interface Endorsement {
  highlight: string;
  body: string;
  name: string;
  role: string;
}

interface EndorsementSwitcherProps {
  endorsements: Endorsement[];
}

export function EndorsementSwitcher({
  endorsements,
}: EndorsementSwitcherProps) {
  const [index, setIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();

  if (endorsements.length === 0) return null;

  const current = endorsements[index];
  const hasMultiple = endorsements.length > 1;

  const prev = () =>
    setIndex((i) => (i - 1 + endorsements.length) % endorsements.length);
  const next = () => setIndex((i) => (i + 1) % endorsements.length);

  return (
    <div className="space-y-8">
      <div aria-live="polite" className="min-h-[140px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={current.name}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 max-w-2xl"
          >
            <p
              className={`${cooper.className} text-2xl sm:text-3xl font-normal tracking-tight text-pine-900 dark:text-white text-balance`}
            >
              “{current.highlight}”
            </p>
            <p className="text-base sm:text-[17px] leading-relaxed text-pine-900/85 dark:text-neutral-200 max-w-[62ch] text-pretty">
              {current.body}
            </p>
            <footer className="pt-1 text-sm">
              <span className="font-medium text-pine-950 dark:text-white">
                {current.name}
              </span>
              <span className="text-muted-foreground"> · {current.role}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      {hasMultiple && (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={prev}
            aria-label="Previous endorsement"
            className="relative after:absolute after:-inset-1.5 after:content-['']"
          >
            <Icon icon={ChevronLeft} />
          </Button>
          <span className="font-mono text-xs tabular-nums text-muted-foreground px-1">
            {index + 1} of {endorsements.length}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={next}
            aria-label="Next endorsement"
            className="relative after:absolute after:-inset-1.5 after:content-['']"
          >
            <Icon icon={ChevronRight} />
          </Button>
        </div>
      )}
    </div>
  );
}

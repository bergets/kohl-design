"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";

let resolvePendingTransition: (() => void) | null = null;
let pendingTargetPath: string | null = null;
let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

function finishPendingTransition() {
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  pendingTargetPath = null;
  if (resolvePendingTransition) {
    const resolve = resolvePendingTransition;
    resolvePendingTransition = null;
    resolve();
  }
}

/**
 * Mount once in app/layout.tsx so active View Transitions resolve
 * as soon as the new App Router pathname commits to the DOM.
 */
export function ViewTransitionSync() {
  const pathname = usePathname();

  React.useLayoutEffect(() => {
    if (!resolvePendingTransition) return;
    if (pendingTargetPath && pathname !== pendingTargetPath) return;
    finishPendingTransition();
  }, [pathname]);

  return null;
}

type TransitionLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: React.ReactNode;
  };

export function TransitionLink({
  href,
  onClick,
  onMouseEnter,
  onTouchStart,
  children,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();

  const targetHref = typeof href === "string" ? href : href.pathname ?? "";

  const handlePrefetch = () => {
    if (targetHref && !targetHref.startsWith("http") && !targetHref.startsWith("#")) {
      router.prefetch(targetHref);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Preserve standard browser behavior for modifier clicks / non-left clicks
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target === "_blank"
    ) {
      return;
    }

    if (!targetHref || targetHref.startsWith("http") || targetHref.startsWith("#")) {
      return;
    }

    const normalizedTarget = targetHref.split(/[?#]/)[0];

    // Same-route click needs no transition
    if (normalizedTarget === pathname) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
      startViewTransition?: (callback: () => void | Promise<void>) => {
        finished: Promise<void>;
      };
    };

    if (prefersReducedMotion || typeof doc.startViewTransition !== "function") {
      return;
    }

    e.preventDefault();
    finishPendingTransition();

    doc.startViewTransition(() => {
      return new Promise<void>((resolve) => {
        resolvePendingTransition = resolve;
        pendingTargetPath = normalizedTarget;
        // Short safety fallback so a slow fetch never freezes the screen
        fallbackTimer = setTimeout(finishPendingTransition, 600);
        router.push(targetHref);
      });
    });
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        handlePrefetch();
      }}
      onTouchStart={(e) => {
        onTouchStart?.(e);
        handlePrefetch();
      }}
      {...props}
    >
      {children}
    </Link>
  );
}

import Link from "next/link";
import { SITE_NAV, SITE_PROFILE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

interface SiteFooterProps {
  className?: string;
  containerClassName?: string;
}

const FOOTER_NAV = SITE_NAV.filter((item) => item.href !== "/");

export function SiteFooter({ className, containerClassName }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "w-full border-t border-border/60 px-6 sm:px-8 md:px-12 lg:px-14 pt-8 pb-24 sm:py-8 text-xs text-muted-foreground font-sans",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
          containerClassName
        )}
      >
        <p className="font-mono text-muted-foreground">
          <Link
            href="/"
            className="text-foreground/80 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            kohl.design
          </Link>{" "}
          · Henrik Kohl · Stockholm
        </p>

        <nav
          aria-label="Site navigation"
          className="flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          {FOOTER_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE_PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            LinkedIn ↗
          </a>
          <a
            href={SITE_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            GitHub ↗
          </a>
          <a
            href="/llms.txt"
            className="font-mono hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            llms.txt
          </a>
        </nav>
      </div>
    </footer>
  );
}

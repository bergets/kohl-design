import type { Metadata } from "next";
import Link from "next/link";
import { cooper } from "@/app/fonts";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollSettle } from "@/components/ScrollSettle";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About — kohl.design",
  description: "About Henrik Kohl and how kohl.design is built.",
};

export default function AboutPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-6 sm:pb-8 md:pb-12 lg:pb-14">

      {/* Main Content Area */}
      <div className="my-auto py-10 sm:py-16 w-full max-w-2xl mx-auto space-y-10 sm:space-y-14">
        <div className="space-y-4">
          <h1
            style={{ viewTransitionName: "page-title-about" }}
            className={`${cooper.className} w-fit text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-pine-800 dark:text-crimson-100 transition-colors duration-300`}
          >
            About
          </h1>
          <p className="text-xl sm:text-2xl text-pine-900 dark:text-white font-normal leading-relaxed max-w-[62ch]">
            I’m Henrik Kohl, a product designer based in Stockholm.
          </p>
        </div>

        {/* Bio Paragraphs */}
        <div
          style={{ viewTransitionName: "page-content" }}
          className="space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed border-t border-pine-800/10 dark:border-[#3B7D6F]/25 pt-8 [&_p]:max-w-[62ch]"
        >
          <ScrollSettle>
            <p>
              Good design starts with the people using what you build. I’ve worked across agencies, consulting, and product teams — taking products from early prototypes to launch, often wearing product and customer-facing hats along the way.
            </p>
          </ScrollSettle>
          <ScrollSettle>
            <p>
              I like considered software: clear typography, calm layouts, and interactions that respond as expected.
            </p>
          </ScrollSettle>
          <ScrollSettle>
            <p>
              Outside of work, I’m with my two kids, drinking good coffee, at the gym, watching Bajen, or tinkering with small web tools and coding agents.
            </p>
          </ScrollSettle>
        </div>

        {/* Colophon Section */}
        <section className="border-t border-pine-800/10 dark:border-[#3B7D6F]/25 pt-8 space-y-5">
          <ScrollSettle>
            <h2 className={`${cooper.className} text-2xl sm:text-3xl font-normal text-pine-900 dark:text-white`}>
              Colophon
            </h2>
          </ScrollSettle>

          <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed [&_p]:max-w-[62ch]">
            <ScrollSettle>
              <p>
                A small corner of the web for trying ideas, maintaining a{" "}
                <Link href="/design-system" className="text-foreground underline underline-offset-4 hover:text-primary dark:hover:text-[#A8E3D2] transition-colors">
                  design system
                </Link>
                , and building alongside coding agents.
              </p>
            </ScrollSettle>
            <ScrollSettle>
              <p>
                Set in <span className="text-foreground font-medium">Cooper</span> and <span className="text-foreground font-medium">DM Sans</span>, paired with Pine, Crimson, and a slow WebGL shader.
              </p>
            </ScrollSettle>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
            <a
              href="https://linkedin.com/in/henrikkohl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary dark:hover:text-[#A8E3D2] font-medium inline-flex items-center gap-1 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3.5" />
            </a>
            <a
              href="https://github.com/bergets"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary dark:hover:text-[#A8E3D2] font-medium inline-flex items-center gap-1 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </section>
      </div>

      </main>
      <SiteFooter />
    </div>
  );
}

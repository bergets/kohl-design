import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PaperLanternPlayground } from "./PaperLanternPlayground";

export const metadata: Metadata = {
  title: "Paper Flower Lantern — kohl.design",
  description:
    "Interactive WebGL 2 pleated paper lantern with internal bulb scattering and lighting rigs.",
};

export default function PaperLanternPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-10 sm:pb-14">
        <PaperLanternPlayground />
      </main>
      <SiteFooter />
    </div>
  );
}

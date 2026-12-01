import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ShaderStudy } from "./ShaderStudy";

export const metadata: Metadata = {
  title: "Shader Studies — kohl.design",
  description:
    "Side-by-side shader studies tuned for BrandFlower and Cooper Regular.",
};

export default function ShadersPlaygroundPage() {
  return (
    <div className="min-h-dvh flex flex-col justify-between relative z-10">
      <SiteHeader />
      <main className="flex-1 w-full flex flex-col justify-between px-6 sm:px-8 md:px-12 lg:px-14 pb-10 sm:pb-14">
        <ShaderStudy />
      </main>
      <SiteFooter />
    </div>
  );
}

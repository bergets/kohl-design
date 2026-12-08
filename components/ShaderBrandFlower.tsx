"use client";

import * as React from "react";
import { GrainGradient, FlutedGlass } from "@paper-design/shaders-react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "framer-motion";
import { BrandFlower } from "@/components/BrandFlower";
import { cn } from "@/lib/utils";

interface ShaderBrandFlowerProps {
  className?: string;
}

const MASK_STYLE: React.CSSProperties = {
  maskImage: "url(/brand-flower.svg)",
  WebkitMaskImage: "url(/brand-flower.svg)",
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
};

export function ShaderBrandFlower({ className }: ShaderBrandFlowerProps) {
  const { resolvedTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const speed = shouldReduceMotion ? 0 : 1;

  if (!mounted) {
    return (
      <div
        className={cn("relative select-none", className)}
        aria-label="kohl.design flower mark"
      >
        <BrandFlower className="size-full text-emblem" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="kohl.design flower mark"
      style={MASK_STYLE}
      className={cn("relative overflow-hidden select-none", className)}
    >
      <GrainGradient
        key={isDark ? "flower-dark" : "flower-light"}
        colors={
          isDark
            ? ["#8AD0BE", "#3B7D6F", "#FCD3D6", "#1F6B5C"]
            : ["#005243", "#1F6B5C", "#93484F", "#03352C"]
        }
        colorBack={isDark ? "#011D18" : "#005243"}
        softness={0.75}
        intensity={0.55}
        noise={0.18}
        shape="wave"
        speed={speed * 0.55}
        style={{ width: "100%", height: "100%" }}
      />
      <div className="absolute inset-0 opacity-65 pointer-events-none">
        <FlutedGlass
          key={isDark ? "glass-dark" : "glass-light"}
          colorBack="#00000000"
          colorShadow={isDark ? "#011D18" : "#011D18"}
          colorHighlight={isDark ? "#FCD3D6" : "#A8E3D2"}
          shadows={isDark ? 0.28 : 0.2}
          highlights={isDark ? 0.14 : 0.18}
          size={0.28}
          angle={12}
          distortion={0.35}
          edges={0.2}
          shape="lines"
          distortionShape="prism"
          speed={speed * 0.25}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </div>
  );
}

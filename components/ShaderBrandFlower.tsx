"use client";

import * as React from "react";
import { FlutedGlass } from "@paper-design/shaders-react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "framer-motion";
import { BrandFlower } from "@/components/BrandFlower";
import { cn } from "@/lib/utils";

interface ShaderBrandFlowerProps {
  className?: string;
}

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
      className={cn("relative overflow-hidden select-none", className)}
    >
      <FlutedGlass
        key={isDark ? "flower-glass-dark" : "flower-glass-light"}
        image={isDark ? "/brand-flower-blush.png" : "/brand-flower-pine.png"}
        fit="contain"
        colorBack="#00000000"
        colorShadow={isDark ? "#011D18" : "#011D18"}
        colorHighlight={isDark ? "#FCD3D6" : "#8AD0BE"}
        shadows={isDark ? 0.28 : 0.22}
        highlights={isDark ? 0.16 : 0.18}
        size={0.26}
        angle={12}
        distortion={0.42}
        edges={0.18}
        shape="lines"
        distortionShape="prism"
        speed={speed * 0.22}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

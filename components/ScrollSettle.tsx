"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ScrollSettleProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollSettle({ children, className }: ScrollSettleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.88, y: 6, filter: "blur(2.5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

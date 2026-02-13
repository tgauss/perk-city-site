"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type AnimatedCardProps = {
  children: ReactNode;
  className?: string;
  hoverScale?: number;
  hoverY?: number;
};

export default function AnimatedCard({
  children,
  className = "",
  hoverScale = 1,
  hoverY = -8,
}: AnimatedCardProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        scale: hoverScale,
        y: hoverY,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
    >
      {children}
    </motion.div>
  );
}

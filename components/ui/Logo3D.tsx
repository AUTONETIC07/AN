"use client";

import { motion } from "framer-motion";

type Logo3DProps = {
  className?: string;
  animated?: boolean;
};

export function Logo3D({ className, animated = true }: Logo3DProps) {
  const content = (
    <span
      className={`relative inline-block select-none font-headline font-black uppercase tracking-[-0.04em] text-transparent bg-gradient-to-r from-secondary-fixed-dim via-secondary to-primary bg-clip-text [text-shadow:0_2px_0_rgba(10,19,26,0.65),0_8px_20px_rgba(0,210,253,0.28)] ${className ?? ""}`}
    >
      AURA-NETIC
      <span
        className="pointer-events-none absolute left-0 top-[1px] -z-10 text-secondary-fixed/35 blur-[1px]"
        aria-hidden
      >
        AURA-NETIC
      </span>
    </span>
  );

  if (!animated) {
    return content;
  }

  return (
    <motion.div
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 190, damping: 18, delay: 0.05 }}
    >
      {content}
    </motion.div>
  );
}

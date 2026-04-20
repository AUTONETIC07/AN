"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 20 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 13) % 100}%`,
  top: `${(idx * 17) % 100}%`,
  duration: 12 + (idx % 8),
  delay: (idx % 5) * 0.5
}));

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,210,253,0.08),transparent_42%),radial-gradient(circle_at_80%_30%,rgba(206,189,255,0.08),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(111,44,255,0.07),transparent_40%)]"
        animate={{
          backgroundPosition: ["0% 0%", "100% 40%", "0% 0%"]
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute h-1.5 w-1.5 rounded-full bg-secondary-fixed/35"
          style={{ left: p.left, top: p.top }}
          animate={{ y: [0, -22, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

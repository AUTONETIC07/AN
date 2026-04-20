"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IconSpan } from "@/components/ui/IconSpan";
import { Logo3D } from "@/components/ui/Logo3D";

export function HeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-5 pb-14 pt-8 sm:pt-10 md:px-8 md:pb-24 md:pt-20">
      <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="z-10">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.08 }}
            className="mb-4 md:mb-6"
          >
            <Logo3D className="text-2xl md:text-3xl" />
          </motion.div>
          <span className="mb-4 inline-block rounded-full border border-secondary-container/20 bg-secondary-container/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary-fixed md:mb-5 md:px-4 md:py-1.5 md:text-[11px]">
            AI Operations Studio
          </span>
          <motion.h1
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 130, damping: 17, delay: 0.16 }}
            className="mb-5 text-[2.65rem] font-bold leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl md:mb-7 md:text-7xl lg:text-8xl"
          >
            Automate Your <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Growth. 24/7.
            </span>
          </motion.h1>
          <p className="mb-8 max-w-lg text-[15px] leading-[1.6] text-on-surface-variant md:mb-10 md:text-lg">
            We design intelligent automation systems that eliminate repetitive
            tasks, accelerate delivery, and help your team scale with clarity.
          </p>
          <div className="flex flex-wrap gap-3 md:gap-4">
            <button className="rounded-xl bg-gradient-to-r from-primary to-primary-container px-5 py-3 text-sm font-bold text-on-primary transition-all hover:shadow-[0_0_30px_rgba(111,44,255,0.3)] sm:px-6 md:px-8 md:py-4 md:text-lg">
              Book a Free Audit Call
            </button>
            <button className="rounded-xl border border-outline-variant/30 bg-surface-container-high/40 px-5 py-3 text-sm font-bold text-on-surface transition-all hover:bg-surface-container-high sm:px-6 md:px-8 md:py-4 md:text-lg">
              Explore Solutions
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/5 shadow-2xl md:rounded-[3rem]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX8hXrWmWYivc3LXiwD1X1pMkOg74zIzCgw-ySZxA2ZiQZr0xEtGte-tEorocHLzmGZcWV2cYABxfvYVlXzVITVpb3AoZ4PiiOacumZ3u-f3LUrsQWiIevZFkrvwQdlTVc9kuo9Llr--dDxiqpKLNGx7ScN0DeKz4QWZy9B_dPesVFZJ9E8dHDcp07rmxAbu4tlq9rXm6130-w2v0uHwgQ_gq4WB7SY1AmLbUMXfJHfFulgSjLF0AIiCAVWFKk0_jf7ICw2uj26N4"
              alt="Abstract violet and cyan energy flows visualizing AI intelligence"
              fill
              className="object-cover opacity-80"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
          </div>

          <div className="glass-panel absolute -bottom-6 -left-2 hidden rounded-2xl border border-white/10 p-6 shadow-2xl sm:block md:-left-12">
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-container">
                <IconSpan
                  icon="bolt"
                  filled
                  className="text-on-secondary"
                />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Operational Efficiency
                </p>
                <p className="text-2xl font-bold text-white">+312%</p>
              </div>
            </div>
            <div className="h-1 w-32 overflow-hidden rounded-full bg-surface-container-high">
              <div className="h-full w-2/3 bg-secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

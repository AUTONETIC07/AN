"use client";

import { Logo3D } from "@/components/ui/Logo3D";

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-surface-variant/60 to-transparent font-headline tracking-tight shadow-ambient-primary backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 md:py-6">
        <Logo3D className="text-base sm:text-lg md:text-2xl" />

        <div className="hidden items-center gap-10 md:flex">
          <a className="text-on-surface-variant transition-colors hover:text-on-surface" href="#services">
            Services
          </a>
          <a className="text-on-surface-variant transition-colors hover:text-on-surface" href="#our-process">
            How We Work
          </a>
          <a className="text-on-surface-variant transition-colors hover:text-on-surface" href="#tools-stack">
            Tools
          </a>
          <a className="border-b-2 border-primary-container pb-1 text-primary" href="#">
            Audit Call
          </a>
        </div>

        <div className="flex items-center gap-2.5 md:gap-4">
          <button className="hidden text-[10px] uppercase tracking-[0.2em] text-outline transition-colors hover:text-secondary sm:block">
            Login
          </button>
          <button className="rounded-lg bg-gradient-to-r from-primary to-primary-container px-3.5 py-1.5 text-xs font-bold text-on-primary transition-transform hover:shadow-[0_0_15px_rgba(111,44,255,0.4)] active:scale-90 sm:text-sm md:px-6 md:py-2 md:text-base">
            Launch Now
          </button>
        </div>
      </div>
    </nav>
  );
}

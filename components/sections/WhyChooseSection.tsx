"use client";

import { whyChooseCards } from "@/data/siteData";
import { IconSpan } from "@/components/ui/IconSpan";
import { TiltCard } from "@/components/ui/TiltCard";

export function WhyChooseSection() {
  return (
    <section className="mx-auto max-w-7xl border-t border-outline-variant/20 px-5 py-14 md:px-8 md:py-24">
      <div className="grid items-start gap-8 md:gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-40 lg:col-span-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-primary">
            The Aura-Netic Edge
          </span>
          <h2 className="mt-3 text-3xl font-bold leading-none tracking-[-0.02em] text-white md:mt-4 md:text-5xl">
            Why Choose <br />
            Our Kinetic <br />
            Flows?
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-[1.6] text-on-surface-variant md:mt-8 md:text-lg">
            We combine strategy, engineering, and enablement so your automation
            investment delivers value from day one.
          </p>
          <div className="mt-8 h-1 w-16 bg-gradient-to-r from-primary to-secondary md:mt-12 md:w-24" />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:col-span-8">
          {whyChooseCards.map((card) => (
            <TiltCard
              key={card.title}
              className={`group rounded-2xl border border-white/5 bg-surface-container-low/50 p-6 transition-all duration-300 will-change-transform md:rounded-3xl md:p-8 ${
                card.color === "primary"
                  ? "hover:border-primary/30"
                  : "hover:border-secondary/30"
              }`}
            >
              <div
                className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-110 md:mb-6 md:h-12 md:w-12 ${
                  card.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary/10 text-secondary"
                }`}
              >
                <IconSpan icon={card.icon} className="text-2xl md:text-3xl" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-white md:mb-4 md:text-xl">{card.title}</h3>
              <p className="text-sm leading-[1.6] text-on-surface-variant">
                {card.description}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { services } from "@/data/siteData";
import { IconSpan } from "@/components/ui/IconSpan";
import { TiltCard } from "@/components/ui/TiltCard";

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-24">
      <div className="mb-10 max-w-2xl md:mb-16">
        <h2 className="mb-4 text-3xl font-bold tracking-[-0.02em] text-on-surface md:mb-5 md:text-5xl">
          Core Architectures
        </h2>
        <p className="text-sm leading-[1.6] text-on-surface-variant md:text-base">
          We build autonomous systems that connect your tools, data, and teams
          into one reliable operating layer.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-3">
        {services.map((service) => (
          <TiltCard
            key={service.title}
            className={`relative overflow-hidden rounded-[1.3rem] border border-outline-variant/10 bg-surface-container-low p-6 transition-all duration-500 will-change-transform hover:bg-surface-container-highest md:rounded-[2rem] md:p-10 ${
              service.wide ? "md:col-span-2" : ""
            }`}
          >
            {service.wide ? (
              <div className="absolute -right-32 -top-32 h-64 w-64 bg-primary/10 blur-[80px]" />
            ) : null}
            <IconSpan
              icon={service.icon}
              className={`${service.tone} mb-4 block text-3xl md:mb-6 md:text-4xl`}
            />
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-3xl">
              {service.title}
            </h3>
            <p className="text-sm leading-[1.6] text-on-surface-variant md:text-lg">
              {service.description}
            </p>
            {service.tags ? (
              <div className="mt-5 flex gap-2 md:mt-8">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-surface-container-high px-3 py-1 text-xs font-mono uppercase tracking-tighter text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </TiltCard>
        ))}

        <TiltCard className="flex flex-col items-center gap-6 rounded-[1.3rem] border border-outline-variant/10 bg-surface-container-low p-6 transition-all duration-500 will-change-transform hover:bg-surface-container-highest md:col-span-2 md:gap-10 md:rounded-[2rem] md:p-10 md:flex-row">
          <div className="w-full md:w-1/2">
            <IconSpan
              icon="face_retouching_natural"
              className="mb-4 block text-3xl text-primary md:mb-6 md:text-4xl"
            />
            <h3 className="mb-3 text-2xl font-bold text-on-surface md:mb-4 md:text-3xl">AI Business Avatars</h3>
            <p className="text-sm leading-[1.6] text-on-surface-variant md:text-lg">
              Hyper-realistic digital twins for sales, support, and internal
              training. Communicate at human speed, at machine scale.
            </p>
          </div>
          <div className="relative w-full md:w-1/2">
            <div className="relative h-[280px] overflow-hidden rounded-2xl border border-white/5 md:h-[320px]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH0i_vTqX7A626lqE-A795p1fWp0U9_w1B0C1S69y6O0fV8R4o9i1U2Y3T4E5R6O7W8A9S0D1F2G3H4J5K6L7Z8X9C0V1B2N3M4"
                alt="Digital avatar portrait with futuristic lighting"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                unoptimized
              />
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

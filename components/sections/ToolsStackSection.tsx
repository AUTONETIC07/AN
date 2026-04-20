"use client";

import { toolsStack } from "@/data/siteData";
import { IconSpan } from "@/components/ui/IconSpan";
import { TiltCard } from "@/components/ui/TiltCard";

export function ToolsStackSection() {
  return (
    <section id="tools-stack" className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-24">
      <div className="mb-10 md:mb-16">
        <span className="text-[11px] uppercase tracking-[0.3em] text-primary">
          Our Tech Ecosystem
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] md:mt-4 md:text-5xl">
          The Tools Stack
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-[1.6] text-on-surface-variant md:mt-4 md:text-base">
          We leverage a curated AI and automation ecosystem to deliver secure,
          scalable, and performance-focused operations.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {toolsStack.map((tool) => (
          <TiltCard
            key={tool.title}
            className={`group rounded-2xl border border-white/5 bg-surface-container-low p-6 transition-all will-change-transform md:p-8 ${
              tool.color === "primary"
                ? "hover:border-primary/20"
                : tool.color === "secondary"
                  ? "hover:border-secondary/20"
                  : "hover:border-tertiary/20"
            }`}
          >
            <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors md:h-12 md:w-12 ${
                  tool.color === "primary"
                    ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary"
                    : tool.color === "secondary"
                      ? "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-on-secondary"
                      : "bg-tertiary/10 text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary"
                }`}
              >
                <IconSpan icon={tool.icon} />
              </div>
              <h3 className="text-lg font-bold text-white md:text-xl">{tool.title}</h3>
            </div>
            <p className="text-sm leading-[1.6] text-on-surface-variant">
              {tool.description}
            </p>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

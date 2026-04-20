import { roadmap } from "@/data/siteData";

export function RoadmapSection() {
  return (
    <section id="our-process" className="bg-surface-container-low/30 py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 text-center md:mb-16">
          <span className="text-[11px] uppercase tracking-[0.3em] text-secondary-fixed">
            How We Work
          </span>
          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-bold tracking-[-0.02em] text-on-surface md:mt-4 md:text-5xl">
            From Setup to Scale: Your AI Journey with Us
          </h2>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10">
          <div className="absolute left-0 top-12 hidden h-[2px] w-full bg-gradient-to-r from-secondary to-transparent opacity-20 md:block" />

          {roadmap.map((item) => (
            <div key={item.step} className="relative">
              <div
                className={`relative z-10 mb-5 flex h-10 w-10 items-center justify-center rounded-full border-2 md:mb-8 md:h-12 md:w-12 ${
                  item.active
                    ? "border-secondary-fixed-dim bg-secondary-fixed-dim text-on-secondary shadow-[0_0_20px_rgba(60,215,255,0.4)]"
                    : "border-secondary-fixed-dim bg-surface-container-highest text-secondary shadow-[0_0_15px_rgba(60,215,255,0.2)]"
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold md:text-sm ${
                    item.active ? "underline" : ""
                  }`}
                >
                  {item.step}
                </span>
              </div>
              <h4 className="mb-3 text-lg font-bold tracking-tight text-white md:mb-4 md:text-xl">
                {item.title}
              </h4>
              <p className="text-sm leading-[1.6] text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

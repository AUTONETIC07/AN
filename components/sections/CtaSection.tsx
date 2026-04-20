export function CtaSection() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-14 text-center md:px-8 md:py-24">
      <div className="relative overflow-hidden rounded-[1.3rem] border border-white/5 bg-gradient-to-br from-surface-container to-surface-container-low p-8 md:rounded-[3rem] md:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(111,44,255,0.05),transparent)]" />
        <h2 className="relative mb-5 text-3xl font-bold tracking-[-0.02em] text-white md:mb-8 md:text-6xl">
          Ready to Build Your <br />
          AI Growth Engine?
        </h2>
        <p className="relative mx-auto mb-7 max-w-xl text-sm leading-[1.6] text-on-surface-variant md:mb-12 md:text-lg">
          Partner with our team to launch AI workflows that reduce manual load,
          improve speed, and compound results every week.
        </p>
        <button className="relative rounded-xl bg-gradient-to-r from-primary to-primary-container px-8 py-3 text-base font-bold text-on-primary transition-transform hover:scale-105 md:rounded-2xl md:px-12 md:py-5 md:text-xl">
          Book Your Strategy Call
        </button>
      </div>
    </section>
  );
}

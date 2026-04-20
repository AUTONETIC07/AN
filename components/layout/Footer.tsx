import { Logo3D } from "@/components/ui/Logo3D";

export function Footer() {
  return (
    <footer className="mt-10 w-full border-t border-outline-variant/20 bg-surface-container-lowest py-8 font-headline text-[9px] uppercase tracking-[0.2em] md:mt-20 md:py-12 md:text-[10px]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 md:flex-row md:gap-8 md:px-12">
        <Logo3D className="text-sm md:text-lg" animated={false} />
        <div className="flex flex-wrap justify-center gap-4 text-outline md:gap-10">
          <a className="transition-colors hover:text-secondary" href="#">
            Privacy
          </a>
          <a className="transition-colors hover:text-secondary" href="#">
            Terms
          </a>
          <a className="transition-colors hover:text-secondary" href="#">
            API Status
          </a>
          <a className="transition-colors hover:text-secondary" href="#">
            LinkedIn
          </a>
        </div>
        <div className="text-center text-primary/80 md:text-[10px]">
          © 2026 AURA-NETIC. ALL SYSTEMS OPERATIONAL.
        </div>
      </div>
    </footer>
  );
}

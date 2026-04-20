type IconSpanProps = {
  icon: string;
  className?: string;
  filled?: boolean;
};

export function IconSpan({ icon, className, filled = false }: IconSpanProps) {
  return (
    <span
      className={`material-symbols-outlined ${className ?? ""}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden
    >
      {icon}
    </span>
  );
}

type PackageBadgeProps = {
  label: string;
  className?: string;
};

/** Pill s gradientním „rámečkem“. */
export function PackageBadge({ label, className = "" }: PackageBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full bg-[linear-gradient(135deg,#47d1d1,#3b82f6)] p-[1px] ${className}`}
    >
      <span className="rounded-full bg-[var(--ph-card)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ph-accent)]">
        {label}
      </span>
    </span>
  );
}

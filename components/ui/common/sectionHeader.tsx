import type { SectionHeaderProps } from "@/lib/types";

export default function SectionHeader({
  title,
  icon: Icon,
  description,
  eyebrow,
}: SectionHeaderProps) {
  return (
    <div className="space-y-1.5">
      {eyebrow && (
        <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
      )}
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          {title}
        </h2>
      </div>
      <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
        {description}
      </p>
    </div>
  );
}

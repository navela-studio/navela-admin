import { cn } from "@/lib/utils";

const tones = {
  positive: "bg-teal-700/10 text-teal-900 dark:bg-teal-300/15 dark:text-teal-100",
  warning: "bg-amber-600/15 text-amber-950 dark:bg-amber-300/15 dark:text-amber-100",
  neutral: "bg-muted text-muted-foreground",
  danger: "bg-destructive/10 text-destructive",
  info: "bg-primary/10 text-primary",
} as const;

export function StatusBadge({
  tone,
  children,
}: {
  tone: keyof typeof tones;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center rounded-full px-2 text-[11px] font-medium tracking-wide",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

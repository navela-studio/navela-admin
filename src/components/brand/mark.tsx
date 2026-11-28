import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path d="M9 23V9h3.2l7.6 9.2V9H23v14h-3.2L12.2 13.8V23H9Z" className="fill-primary-foreground" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-baseline gap-1.5", className)}>
      <span className="font-heading text-lg leading-none tracking-tight">Navela</span>
      <span className="text-[10px] font-medium uppercase tracking-[0.18em] opacity-60">Admin</span>
    </span>
  );
}

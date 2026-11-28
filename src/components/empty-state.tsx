import {
  FolderOpen,
  Inbox,
  LineChart,
  SearchX,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const icons = {
  users: Users,
  search: SearchX,
  inbox: Inbox,
  files: FolderOpen,
  chart: LineChart,
} as const;

export type EmptyIcon = keyof typeof icons;

export function EmptyState({
  icon = "inbox",
  title,
  description,
  action,
  onAction,
  className,
}: {
  icon?: EmptyIcon;
  title: string;
  description: string;
  action?: string;
  onAction?: () => void;
  className?: string;
}) {
  const Icon: LucideIcon = icons[icon];
  return (
    <div className={cn("grid justify-items-center gap-3 px-6 py-12 text-center", className)}>
      <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="grid max-w-sm gap-1">
        <h2 className="font-heading text-xl tracking-tight">{title}</h2>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {action ? (
        <Button type="button" variant="outline" className="mt-1" onClick={onAction}>
          {action}
        </Button>
      ) : null}
    </div>
  );
}

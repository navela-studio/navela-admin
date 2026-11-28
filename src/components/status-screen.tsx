import { Link } from "@/i18n/navigation";
import { Mark } from "@/components/brand/mark";
import { Button } from "@/components/ui/button";

export function StatusScreen({
  code,
  title,
  description,
  action,
  href,
}: {
  code: string;
  title: string;
  description: string;
  action: string;
  href: "/dashboard" | "/login";
}) {
  return (
    <div className="grid min-h-svh place-items-center bg-background px-6 py-16">
      <div className="grid max-w-md justify-items-center gap-5 text-center">
        <Mark />
        <p className="font-heading text-6xl tracking-tight text-primary">{code}</p>
        <div className="grid gap-2">
          <h1 className="font-heading text-3xl tracking-tight">{title}</h1>
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <Button asChild size="lg">
          <Link href={href}>{action}</Link>
        </Button>
      </div>
    </div>
  );
}

import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CtaLink({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150";
  const variants = {
    solid: "border border-ivory bg-accent text-ivory hover:border-accent hover:bg-background hover:text-accent",
    outline: "border border-accent text-accent hover:bg-accent hover:text-ivory",
    ghost: "text-accent hover:underline",
  } as const;

  return (
    <Link to={href} className={cn(base, variants[variant], className)}>
      {children}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

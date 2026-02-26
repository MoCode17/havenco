import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "gold" | "outline" | "dark";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "gold", children, className }: BadgeProps) {
  const variants = {
    gold: "bg-gold/40 text-obsidian border border-gold/30",
    outline: "border border-silk/20 text-silk",
    dark: "bg-smoke text-silk",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[10px] font-accent font-medium tracking-widest uppercase rounded-full",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

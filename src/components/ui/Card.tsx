import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "bg-obsidian border border-silk/5 overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}

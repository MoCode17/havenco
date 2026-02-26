import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-silk">
        {title}
      </h2>
      {subtitle && (
        <p className="text-mist font-body text-base md:text-lg max-w-2xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

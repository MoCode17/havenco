"use client";

import { cn } from "@/lib/utils";
import { filterOptions } from "@/lib/data";

interface FilterPillsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function FilterPills({ activeFilter, onFilterChange }: FilterPillsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {filterOptions.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={cn(
            "px-5 py-2 text-[10px] font-accent font-medium tracking-widest uppercase rounded-full border transition-all duration-300 cursor-pointer",
            activeFilter === filter
              ? "bg-gold text-void border-gold"
              : "border-silk/20 text-mist hover:border-gold/50 hover:text-silk"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

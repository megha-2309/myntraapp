import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface FilterChip {
  id: string;
  label: string;
  hasDropdown?: boolean;
}

const filters: FilterChip[] = [
  { id: "filter", label: "Filter" },
  { id: "size", label: "Size", hasDropdown: true },
  { id: "color", label: "Color", hasDropdown: true },
];

const FilterChips = () => {
  const [activeFilter, setActiveFilter] = useState<string | null>("filter");

  return (
    <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => setActiveFilter(activeFilter === filter.id ? null : filter.id)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
            activeFilter === filter.id
              ? "gradient-primary text-primary-foreground shadow-card"
              : "bg-card border border-border text-foreground hover:border-primary/50"
          )}
        >
          {filter.id === "filter" && <SlidersHorizontal className="w-4 h-4" />}
          {filter.label}
          {filter.hasDropdown && <ChevronDown className="w-4 h-4" />}
        </button>
      ))}
    </div>
  );
};

export default FilterChips;

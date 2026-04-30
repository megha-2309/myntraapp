import { useState, useRef, useEffect } from "react";
import { SlidersHorizontal, ChevronDown, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const availableColors = [
  { id: "red", name: "Red", hex: "#EF4444" },
  { id: "blue", name: "Blue", hex: "#3B82F6" },
  { id: "green", name: "Green", hex: "#22C55E" },
  { id: "black", name: "Black", hex: "#1F2937" },
  { id: "white", name: "White", hex: "#F9FAFB" },
  { id: "pink", name: "Pink", hex: "#EC4899" },
  { id: "yellow", name: "Yellow", hex: "#EAB308" },
  { id: "purple", name: "Purple", hex: "#A855F7" },
  { id: "orange", name: "Orange", hex: "#F97316" },
  { id: "grey", name: "Grey", hex: "#6B7280" },
];

interface ProductFiltersProps {
  availableSizes: string[];
  availableColorNames: string[];
  selectedSizes: string[];
  selectedColors: string[];
  onSizeChange: (sizes: string[]) => void;
  onColorChange: (colors: string[]) => void;
  onClearFilters: () => void;
}

const ProductFilters = ({
  availableSizes,
  availableColorNames,
  selectedSizes,
  selectedColors,
  onSizeChange,
  onColorChange,
  onClearFilters,
}: ProductFiltersProps) => {
  const [sizeDropdownOpen, setSizeDropdownOpen] = useState(false);
  const [colorDropdownOpen, setColorDropdownOpen] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sizeRef.current && !sizeRef.current.contains(e.target as Node)) {
        setSizeDropdownOpen(false);
      }
      if (colorRef.current && !colorRef.current.contains(e.target as Node)) {
        setColorDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      onSizeChange(selectedSizes.filter(s => s !== size));
    } else {
      onSizeChange([...selectedSizes, size]);
    }
  };

  const toggleColor = (color: string) => {
    if (selectedColors.includes(color)) {
      onColorChange(selectedColors.filter(c => c !== color));
    } else {
      onColorChange([...selectedColors, color]);
    }
  };

  const getColorHex = (colorName: string): string => {
    const color = availableColors.find(c => 
      c.name.toLowerCase() === colorName.toLowerCase()
    );
    return color?.hex || "#6B7280";
  };

  const hasActiveFilters = selectedSizes.length > 0 || selectedColors.length > 0;

  return (
    <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto scrollbar-hide bg-card border-b border-border">
      <button
        onClick={onClearFilters}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
          hasActiveFilters
            ? "gradient-primary text-primary-foreground shadow-card"
            : "bg-muted/50 border border-border text-foreground hover:border-primary/50"
        )}
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filter
        {hasActiveFilters && (
          <span className="ml-1 w-5 h-5 bg-primary-foreground/20 rounded-full flex items-center justify-center text-xs">
            {selectedSizes.length + selectedColors.length}
          </span>
        )}
      </button>

      <div className="relative" ref={sizeRef}>
        <button
          onClick={() => {
            setSizeDropdownOpen(!sizeDropdownOpen);
            setColorDropdownOpen(false);
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
            selectedSizes.length > 0
              ? "bg-primary text-primary-foreground"
              : "bg-muted/50 border border-border text-foreground hover:border-primary/50"
          )}
        >
          Size
          {selectedSizes.length > 0 && (
            <span className="text-xs">({selectedSizes.length})</span>
          )}
          <ChevronDown className={cn("w-4 h-4 transition-transform", sizeDropdownOpen && "rotate-180")} />
        </button>

        {sizeDropdownOpen && (
          <div className="absolute top-full left-0 mt-2 w-64 bg-card rounded-xl shadow-lg border border-border z-50 p-3 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-foreground">Select Sizes</span>
              {selectedSizes.length > 0 && (
                <button
                  onClick={() => onSizeChange([])}
                  className="text-xs text-primary hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-lg border transition-all",
                    selectedSizes.includes(size)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background border-border hover:border-primary/50"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="relative" ref={colorRef}>
        <button
          onClick={() => {
            setColorDropdownOpen(!colorDropdownOpen);
            setSizeDropdownOpen(false);
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
            selectedColors.length > 0
              ? "bg-primary text-primary-foreground"
              : "bg-muted/50 border border-border text-foreground hover:border-primary/50"
          )}
        >
          Color
          {selectedColors.length > 0 && (
            <span className="text-xs">({selectedColors.length})</span>
          )}
          <ChevronDown className={cn("w-4 h-4 transition-transform", colorDropdownOpen && "rotate-180")} />
        </button>

        {colorDropdownOpen && (
          <div className="absolute top-full left-0 mt-2 w-72 bg-card rounded-xl shadow-lg border border-border z-50 p-3 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-foreground">Select Colors</span>
              {selectedColors.length > 0 && (
                <button
                  onClick={() => onColorChange([])}
                  className="text-xs text-primary hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {availableColorNames.map((colorName) => {
                const isSelected = selectedColors.includes(colorName);
                const hex = getColorHex(colorName);
                return (
                  <button
                    key={colorName}
                    onClick={() => toggleColor(colorName)}
                    className={cn(
                      "flex flex-col items-center gap-1 p-2 rounded-lg transition-all",
                      isSelected ? "bg-primary/10 ring-2 ring-primary" : "hover:bg-muted/50"
                    )}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full border-2 flex items-center justify-center",
                        isSelected ? "border-primary" : "border-border"
                      )}
                      style={{ backgroundColor: hex }}
                    >
                      {isSelected && (
                        <Check className={cn(
                          "w-4 h-4",
                          hex === "#F9FAFB" ? "text-foreground" : "text-white"
                        )} />
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground truncate w-full text-center">
                      {colorName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {hasActiveFilters && (
        <div className="flex items-center gap-2 ml-2">
          {selectedSizes.map(size => (
            <span
              key={size}
              className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {size}
              <X
                className="w-3 h-3 cursor-pointer hover:text-primary/70"
                onClick={() => toggleSize(size)}
              />
            </span>
          ))}
          {selectedColors.map(color => (
            <span
              key={color}
              className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getColorHex(color) }}
              />
              {color}
              <X
                className="w-3 h-3 cursor-pointer hover:text-primary/70"
                onClick={() => toggleColor(color)}
              />
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductFilters;

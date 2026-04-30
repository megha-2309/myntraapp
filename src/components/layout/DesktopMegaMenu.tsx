import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface MicroCategory {
  id: string;
  name: string;
}

interface SubCategory {
  id: string;
  name: string;
  microCategories: MicroCategory[];
}

interface MainCategory {
  id: string;
  name: string;
  subCategories: SubCategory[];
}

interface DesktopMegaMenuProps {
  activeCategory: string | null;
  onCategoryHover: (categoryId: string | null) => void;
  categories: MainCategory[];
}

const categoryColors: Record<string, string> = {
  men: "text-primary",
  women: "text-pink-500",
  kids: "text-orange-500",
  home: "text-amber-600",
  beauty: "text-purple-500",
  gadgets: "text-blue-500",
};

const DesktopMegaMenu = ({ activeCategory, onCategoryHover, categories }: DesktopMegaMenuProps) => {
  const currentCategory = categories.find((c) => c.id === activeCategory);

  if (!activeCategory || !currentCategory) return null;

  return (
    <div
      className="absolute top-full left-0 w-full bg-card shadow-xl border-t border-border z-50"
      onMouseEnter={() => onCategoryHover(activeCategory)}
      onMouseLeave={() => onCategoryHover(null)}
    >
      <div className="max-w-6xl mx-auto px-8 py-6">
        <div className="grid grid-cols-4 lg:grid-cols-5 gap-8">
          {currentCategory.subCategories.map((subCategory) => (
            <div key={subCategory.id}>
              <h3 className={cn(
                "font-bold text-sm mb-3 uppercase tracking-wide",
                categoryColors[activeCategory]
              )}>
                {subCategory.name}
              </h3>
              <ul className="space-y-2">
                {subCategory.microCategories.slice(0, 8).map((micro) => (
                  <li key={micro.id}>
                    <Link
                      to={`/category/${activeCategory}?sub=${subCategory.id}&item=${micro.id}`}
                      className="text-sm text-muted-foreground hover:text-foreground hover:font-medium transition-colors"
                      onClick={() => onCategoryHover(null)}
                    >
                      {micro.name}
                    </Link>
                  </li>
                ))}
                {subCategory.microCategories.length > 8 && (
                  <li>
                    <Link
                      to={`/category/${activeCategory}?sub=${subCategory.id}`}
                      className={cn("text-sm font-semibold", categoryColors[activeCategory])}
                      onClick={() => onCategoryHover(null)}
                    >
                      View All →
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-muted-foreground">Shop from top brands in </span>
              <span className={cn("font-bold", categoryColors[activeCategory])}>
                {currentCategory.name}
              </span>
            </div>
            <Link
              to={`/category/${activeCategory}`}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold transition-colors",
                "bg-primary text-primary-foreground hover:bg-primary/90"
              )}
              onClick={() => onCategoryHover(null)}
            >
              Shop All {currentCategory.name}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesktopMegaMenu;

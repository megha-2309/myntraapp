import { useState, useEffect } from "react";
import { X, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { admin } from "@/lib/api";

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
  icon?: string;
  subCategories: SubCategory[];
}

interface MegaMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categoryColors: Record<string, string> = {
  men: "text-primary",
  women: "text-pink-500",
  kids: "text-orange-500",
  home: "text-amber-600",
  beauty: "text-purple-500",
  gadgets: "text-blue-500",
};

const MegaMenu = ({ open, onOpenChange }: MegaMenuProps) => {
  const [activeCategory, setActiveCategory] = useState<string>("men");
  const [categories, setCategories] = useState<MainCategory[]>([]);

  useEffect(() => {
    if (open && categories.length === 0) {
      admin.getCategories()
        .then((res) => {
          const data = res.data?.categories || res.data || [];
          if (Array.isArray(data) && data.length > 0) {
            setCategories(data);
            setActiveCategory(data[0].id);
          }
        })
        .catch(() => {});
    }
  }, [open]);

  const currentCategory = categories.find((c) => c.id === activeCategory);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full max-w-md p-0">
        <SheetHeader className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg font-bold">Shop By Category</SheetTitle>
            <button onClick={() => onOpenChange(false)} className="p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex gap-1 mt-3 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex-shrink-0 py-2 px-3 text-sm font-semibold rounded-lg transition-all",
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-foreground hover:bg-muted"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-160px)]">
          <div className="p-4">
            {currentCategory?.subCategories.map((subCategory) => (
              <div key={subCategory.id} className="mb-6">
                <h3 className={cn("font-bold text-sm mb-3", categoryColors[activeCategory])}>
                  {subCategory.name}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {subCategory.microCategories.map((micro) => (
                    <Link
                      key={micro.id}
                      to={`/category/${activeCategory}?sub=${subCategory.id}&item=${micro.id}`}
                      onClick={() => onOpenChange(false)}
                      className="flex items-center justify-between p-2.5 bg-muted/30 rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors group"
                    >
                      <span className="truncate">{micro.name}</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default MegaMenu;

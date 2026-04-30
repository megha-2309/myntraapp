import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: "fashion",
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=200&fit=crop",
    color: "text-primary",
  },
  {
    id: "beauty",
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop",
    color: "text-foreground",
  },
  {
    id: "home",
    name: "Homeliving",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=200&h=200&fit=crop",
    color: "text-foreground",
  },
  {
    id: "footwear",
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
    color: "text-foreground",
  },
  {
    id: "accessories",
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=200&h=200&fit=crop",
    color: "text-foreground",
  },
];

interface CategoryCirclesProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

const CategoryCircles = ({ activeCategory, onCategoryChange }: CategoryCirclesProps) => {
  return (
    <div className="bg-card py-4">
      <div className="flex justify-around px-2 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="flex flex-col items-center gap-2 min-w-[70px]"
          >
            <div
              className={cn(
                "w-16 h-16 rounded-full overflow-hidden border-2 transition-all",
                activeCategory === cat.id
                  ? "border-primary"
                  : "border-transparent"
              )}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                activeCategory === cat.id ? "text-primary" : "text-foreground"
              )}
            >
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryCircles;

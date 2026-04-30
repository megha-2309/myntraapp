// Frontend Categories - Synced with Admin Categories
// This file exports categories in a format suitable for frontend display

import { mainCategories as adminCategories, MainCategory, SubCategory, MicroCategory } from "./adminMockData";

export type { MainCategory, SubCategory, MicroCategory };

// Re-export admin categories for frontend use
export const mainCategories = adminCategories;

// Get all main category names for navigation tabs
export const getMainCategoryTabs = () => [
  { id: "all", name: "All", icon: "LayoutGrid" },
  ...mainCategories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    icon: cat.icon,
  })),
];

// Get a specific main category by ID
export const getMainCategoryById = (id: string): MainCategory | undefined => {
  return mainCategories.find((cat) => cat.id === id);
};

// Get all sub-categories for a main category
export const getSubCategoriesByMainId = (mainCategoryId: string): SubCategory[] => {
  const mainCat = mainCategories.find((cat) => cat.id === mainCategoryId);
  return mainCat?.subCategories || [];
};

// Get all micro-categories for a sub-category
export const getMicroCategoriesBySubId = (subCategoryId: string): MicroCategory[] => {
  for (const main of mainCategories) {
    const sub = main.subCategories.find((s) => s.id === subCategoryId);
    if (sub) return sub.microCategories;
  }
  return [];
};

// Get full category path (Main > Sub > Micro)
export const getCategoryPath = (microCategoryId: string): {
  main: MainCategory | null;
  sub: SubCategory | null;
  micro: MicroCategory | null;
} => {
  for (const main of mainCategories) {
    for (const sub of main.subCategories) {
      const micro = sub.microCategories.find((m) => m.id === microCategoryId);
      if (micro) {
        return { main, sub, micro };
      }
    }
  }
  return { main: null, sub: null, micro: null };
};

// Search categories by name
export const searchCategories = (query: string): {
  mainCategories: MainCategory[];
  subCategories: Array<{ sub: SubCategory; main: MainCategory }>;
  microCategories: Array<{ micro: MicroCategory; sub: SubCategory; main: MainCategory }>;
} => {
  const lowerQuery = query.toLowerCase();
  const result = {
    mainCategories: [] as MainCategory[],
    subCategories: [] as Array<{ sub: SubCategory; main: MainCategory }>,
    microCategories: [] as Array<{ micro: MicroCategory; sub: SubCategory; main: MainCategory }>,
  };

  for (const main of mainCategories) {
    if (main.name.toLowerCase().includes(lowerQuery)) {
      result.mainCategories.push(main);
    }
    for (const sub of main.subCategories) {
      if (sub.name.toLowerCase().includes(lowerQuery)) {
        result.subCategories.push({ sub, main });
      }
      for (const micro of sub.microCategories) {
        if (micro.name.toLowerCase().includes(lowerQuery)) {
          result.microCategories.push({ micro, sub, main });
        }
      }
    }
  }

  return result;
};

// Get all micro-categories flat list (for dropdowns, filters)
export const getAllMicroCategories = (): Array<{
  micro: MicroCategory;
  subName: string;
  mainName: string;
  fullPath: string;
}> => {
  const result: Array<{
    micro: MicroCategory;
    subName: string;
    mainName: string;
    fullPath: string;
  }> = [];

  for (const main of mainCategories) {
    for (const sub of main.subCategories) {
      for (const micro of sub.microCategories) {
        result.push({
          micro,
          subName: sub.name,
          mainName: main.name,
          fullPath: `${main.name} → ${sub.name} → ${micro.name}`,
        });
      }
    }
  }

  return result;
};

// Visual categories for circular image display on frontend
export interface VisualCategory {
  id: string;
  name: string;
  image: string;
}

export const getVisualCategoriesByMain = (mainCategoryId: string): VisualCategory[] => {
  const visualImages: Record<string, Record<string, string>> = {
    men: {
      "men-topwear": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop",
      "men-bottomwear": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&h=150&fit=crop",
      "men-footwear": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=150&h=150&fit=crop",
      "men-ethnic": "https://images.unsplash.com/photo-1599662875272-64de8fd87506?w=150&h=150&fit=crop",
      "men-accessories": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop",
    },
    women: {
      "women-indian": "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=150&h=150&fit=crop",
      "women-western": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150&h=150&fit=crop",
      "women-footwear": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=150&h=150&fit=crop",
      "women-jewellery": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=150&h=150&fit=crop",
      "women-beauty": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop",
    },
    kids: {
      "kids-boys": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&h=150&fit=crop",
      "kids-girls": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=150&h=150&fit=crop",
      "kids-footwear": "https://images.unsplash.com/photo-1555009306-30ce69a4a03f?w=150&h=150&fit=crop",
      "kids-infants": "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=150&h=150&fit=crop",
    },
    home: {
      "home-bed": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=150&h=150&fit=crop",
      "home-bath": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=150&h=150&fit=crop",
      "home-decor": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop",
      "home-kitchen": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop",
    },
    beauty: {
      "beauty-makeup": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop",
      "beauty-skincare": "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=150&h=150&fit=crop",
      "beauty-haircare": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=150&h=150&fit=crop",
      "beauty-fragrances": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=150&h=150&fit=crop",
    },
    gadgets: {
      "gadgets-wearables": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop",
      "gadgets-audio": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop",
      "gadgets-mobile": "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=150&h=150&fit=crop",
    },
  };

  const main = mainCategories.find((m) => m.id === mainCategoryId);
  if (!main) return [];

  return main.subCategories.map((sub) => ({
    id: sub.id,
    name: sub.name,
    image: visualImages[mainCategoryId]?.[sub.id] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&h=150&fit=crop",
  }));
};

// Get total listing count for a category
export const getCategoryListingCount = (categoryId: string): number => {
  // Check if it's a main category
  const main = mainCategories.find((m) => m.id === categoryId);
  if (main) {
    return main.subCategories.reduce(
      (acc, sub) =>
        acc + sub.microCategories.reduce((microAcc, micro) => microAcc + micro.listingCount, 0),
      0
    );
  }

  // Check if it's a sub-category
  for (const mainCat of mainCategories) {
    const sub = mainCat.subCategories.find((s) => s.id === categoryId);
    if (sub) {
      return sub.microCategories.reduce((acc, micro) => acc + micro.listingCount, 0);
    }
  }

  // Check if it's a micro-category
  for (const mainCat of mainCategories) {
    for (const sub of mainCat.subCategories) {
      const micro = sub.microCategories.find((m) => m.id === categoryId);
      if (micro) return micro.listingCount;
    }
  }

  return 0;
};

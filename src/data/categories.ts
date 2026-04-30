export interface SubCategory {
  id: string;
  name: string;
  items?: string[];
}

export interface CategorySection {
  id: string;
  name: string;
  subcategories: string[];
}

export interface MainCategory {
  id: string;
  name: string;
  icon: string;
  sections: CategorySection[];
  ageFilters?: string[];
  quickFilters?: string[];
}

// Men's Category Structure
export const menCategories: MainCategory = {
  id: "men",
  name: "Men",
  icon: "User",
  quickFilters: ["Price Crash", "Top Brands", "Top Rated", "New Arrivals"],
  sections: [
    {
      id: "topwear",
      name: "Topwear",
      subcategories: ["T-Shirts", "Casual Shirts", "Formal Shirts", "Sweatshirts", "Sweaters", "Jackets", "Blazers & Coats", "Suits", "Rain Jackets"]
    },
    {
      id: "bottomwear",
      name: "Bottomwear",
      subcategories: ["Jeans", "Casual Trousers", "Formal Trousers", "Shorts", "Track Pants & Joggers"]
    },
    {
      id: "innerwear",
      name: "Innerwear & Sleepwear",
      subcategories: ["Briefs & Trunks", "Boxers", "Vests", "Sleepwear & Loungewear", "Thermals"]
    },
    {
      id: "footwear",
      name: "Footwear",
      subcategories: ["Casual Shoes", "Sports Shoes", "Formal Shoes", "Sneakers", "Sandals & Floaters", "Flip Flops", "Socks"]
    },
    {
      id: "indian-festive",
      name: "Indian & Festive Wear",
      subcategories: ["Kurtas & Kurta Sets", "Sherwanis", "Nehru Jackets", "Dhotis"]
    },
    {
      id: "sports",
      name: "Sports & Active Wear",
      subcategories: ["Sports Shoes", "Sports Sandals", "Active T-Shirts", "Track Pants & Shorts", "Tracksuits", "Jackets & Sweatshirts", "Sports Accessories", "Swimwear"]
    },
    {
      id: "accessories",
      name: "Fashion Accessories",
      subcategories: ["Wallets", "Belts", "Perfumes & Body Mists", "Trimmers", "Deodorants", "Ties, Cufflinks & Pocket Squares", "Accessory Gift Sets", "Caps & Hats", "Mufflers, Scarves & Gloves", "Phone Cases", "Rings & Wristwear", "Helmets"]
    },
    {
      id: "gadgets",
      name: "Gadgets",
      subcategories: ["Smart Wearables", "Fitness Gadgets", "Headphones", "Speakers"]
    },
    {
      id: "bags",
      name: "Bags & Backpacks",
      subcategories: ["Backpacks", "Messenger Bags", "Laptop Bags", "Travel Bags"]
    },
    {
      id: "grooming",
      name: "Personal Care & Grooming",
      subcategories: ["Skincare", "Hair Care", "Beard Care", "Fragrances"]
    },
    {
      id: "eyewear",
      name: "Sunglasses & Frames",
      subcategories: ["Sunglasses", "Spectacle Frames"]
    },
    {
      id: "watches",
      name: "Watches",
      subcategories: ["Analog Watches", "Digital Watches", "Smart Watches"]
    },
    {
      id: "plus-size",
      name: "Plus Size",
      subcategories: ["Plus Size Shirts", "Plus Size T-Shirts", "Plus Size Jeans"]
    },
    {
      id: "luggage",
      name: "Luggages & Trolleys",
      subcategories: ["Trolley Bags", "Duffle Bags", "Travel Accessories"]
    }
  ]
};

// Women's Category Structure
export const womenCategories: MainCategory = {
  id: "women",
  name: "Women",
  icon: "Users",
  quickFilters: ["Price Crash", "Top Brands", "Top Rated", "New Arrivals"],
  sections: [
    {
      id: "indian-fusion",
      name: "Indian & Fusion Wear",
      subcategories: ["Kurtas & Suits", "Kurtis, Tunics & Tops", "Sarees", "Ethnic Wear", "Leggings, Salwars & Churidars", "Skirts & Palazzos", "Dress Materials", "Lehenga Cholis", "Dupattas & Shawls", "Jackets"]
    },
    {
      id: "western",
      name: "Western Wear",
      subcategories: ["Dresses", "Tops", "Tshirts", "Jeans", "Trousers & Capris", "Shorts & Skirts", "Co-ords", "Playsuits", "Jumpsuits", "Shrugs", "Sweaters & Sweatshirts", "Jackets & Coats", "Blazers & Waistcoats"]
    },
    {
      id: "footwear",
      name: "Footwear",
      subcategories: ["Flats", "Casual Shoes", "Heels", "Boots", "Sports Shoes & Floaters"]
    },
    {
      id: "lingerie",
      name: "Lingerie & Sleepwear",
      subcategories: ["Bra", "Briefs", "Shapewear", "Sleepwear & Loungewear", "Swimwear", "Camisoles & Thermals"]
    },
    {
      id: "sports",
      name: "Sports & Active Wear",
      subcategories: ["Clothing", "Footwear", "Sports Accessories", "Sports Equipment"]
    },
    {
      id: "beauty",
      name: "Beauty & Personal Care",
      subcategories: ["Makeup", "Skincare", "Premium Beauty", "Lipsticks", "Fragrances"]
    },
    {
      id: "gadgets",
      name: "Gadgets",
      subcategories: ["Smart Wearables", "Fitness Gadgets", "Headphones", "Speakers"]
    },
    {
      id: "jewellery",
      name: "Jewellery",
      subcategories: ["Fashion Jewellery", "Fine Jewellery", "Earrings"]
    },
    {
      id: "accessories",
      name: "Belts, Scarves & More",
      subcategories: ["Belts", "Scarves & Stoles", "Caps & Hats", "Hair Accessories"]
    },
    {
      id: "watches",
      name: "Watches & Wearables",
      subcategories: ["Watches", "Smart Watches", "Fitness Bands"]
    },
    {
      id: "eyewear",
      name: "Sunglasses & Frames",
      subcategories: ["Sunglasses", "Spectacle Frames"]
    },
    {
      id: "maternity",
      name: "Maternity",
      subcategories: ["Maternity Wear", "Nursing Wear"]
    },
    {
      id: "bags",
      name: "Handbags, Bags & Wallets",
      subcategories: ["Handbags", "Clutches", "Wallets", "Sling Bags", "Tote Bags"]
    },
    {
      id: "backpacks",
      name: "Backpacks",
      subcategories: ["Casual Backpacks", "Laptop Bags", "Travel Bags"]
    },
    {
      id: "luggage",
      name: "Luggages & Trolleys",
      subcategories: ["Trolley Bags", "Duffle Bags", "Travel Accessories"]
    },
    {
      id: "plus-size",
      name: "Plus Size",
      subcategories: ["Plus Size Kurtas", "Plus Size Dresses", "Plus Size Tops"]
    }
  ]
};

// Kids Category Structure
export const kidsCategories: MainCategory = {
  id: "kids",
  name: "Kids",
  icon: "Smile",
  ageFilters: ["0-6 Months", "6-24 Months", "2-4 Years", "4-6 Years", "6-8 Years", "8-14 Years", "14-16 Years"],
  quickFilters: ["Price Crash", "Top Brands", "Top Rated", "New Arrivals"],
  sections: [
    {
      id: "boys",
      name: "Boys Clothing",
      subcategories: ["T-Shirts", "Shirts", "Shorts", "Jeans", "Trousers", "Clothing Sets", "Ethnic Wear", "Track Pants & Pyjamas", "Jacket, Sweater & Sweatshirts", "Party Wear", "Innerwear & Thermals", "Nightwear & Loungewear", "Value Packs"]
    },
    {
      id: "girls",
      name: "Girls Clothing",
      subcategories: ["Dresses", "Tops", "Tshirts", "Clothing Sets", "Lehenga Choli", "Kurta Sets", "Party Wear", "Dungarees & Jumpsuits", "Skirts & Shorts", "Tights & Leggings", "Jeans, Trousers & Capris", "Jacket, Sweater & Sweatshirts", "Innerwear & Thermals", "Nightwear & Loungewear", "Value Packs"]
    },
    {
      id: "footwear",
      name: "Footwear",
      subcategories: ["Casual Shoes", "Flipflops", "Sports Shoes", "Flats", "Sandals", "Heels", "School Shoes", "Socks"]
    },
    {
      id: "infants",
      name: "Infants",
      subcategories: ["Bodysuits", "Rompers & Sleepsuits", "Clothing Sets", "Tshirts & Tops", "Dresses", "Bottom Wear", "Winter Wear", "Innerwear & Sleepwear", "Infant Care"]
    },
    {
      id: "toys",
      name: "Toys & Games",
      subcategories: ["Learning & Development", "Activity Toys", "Soft Toys", "Action Figure / Play Set"]
    },
    {
      id: "home-bath",
      name: "Home & Bath",
      subcategories: ["Bedding", "Towels", "Bath Accessories"]
    },
    {
      id: "personal-care",
      name: "Personal Care",
      subcategories: ["Skincare", "Hair Care", "Bath & Shower"]
    },
    {
      id: "accessories",
      name: "Kids Accessories",
      subcategories: ["Bags & Backpacks", "Watches", "Jewellery & Hair Accessory", "Sunglasses", "Masks & Protective Gears", "Caps & Hats"]
    },
    {
      id: "brands",
      name: "Brands",
      subcategories: ["H&M", "Max Kids", "Pantaloons", "United Colors Of Benetton Kids", "YK", "U.S. Polo Assn. Kids", "Mothercare", "HRX"]
    }
  ]
};

// Home Category Structure
export const homeCategories: MainCategory = {
  id: "home",
  name: "Home",
  icon: "Home",
  quickFilters: ["Price Crash", "Top Brands", "Top Rated", "New Arrivals"],
  sections: [
    {
      id: "bedding",
      name: "Bedding",
      subcategories: ["Bedsheets", "Blankets & Quilts", "Pillows & Cushions", "Mattress Protectors", "Bed Covers"]
    },
    {
      id: "furnishing",
      name: "Furnishing",
      subcategories: ["Curtains", "Cushion Covers", "Carpets & Rugs", "Sofa Covers"]
    },
    {
      id: "bath",
      name: "Bath",
      subcategories: ["Towels", "Bath Mats", "Shower Curtains", "Bath Accessories"]
    },
    {
      id: "decor",
      name: "Decor",
      subcategories: ["Wall Decor", "Photo Frames", "Showpieces", "Clocks", "Mirrors"]
    },
    {
      id: "kitchen",
      name: "Kitchen",
      subcategories: ["Cookware", "Serveware", "Storage", "Kitchen Tools"]
    },
    {
      id: "dining",
      name: "Dining",
      subcategories: ["Dinnerware", "Cutlery", "Glassware", "Table Linen"]
    },
    {
      id: "lighting",
      name: "Lighting",
      subcategories: ["Lamps", "Ceiling Lights", "Decorative Lights", "LED Lights"]
    },
    {
      id: "storage",
      name: "Storage",
      subcategories: ["Organisers", "Boxes & Baskets", "Laundry Bags", "Wardrobe Organisers"]
    }
  ]
};

// Main category tabs for navigation
export const mainCategories = [
  { id: "all", name: "All", icon: "LayoutGrid" },
  { id: "men", name: "Men", icon: "User" },
  { id: "women", name: "Women", icon: "Users" },
  { id: "kids", name: "Kids", icon: "Smile" },
  { id: "home", name: "Home", icon: "Home" },
];

// Get category data by ID
export const getCategoryById = (id: string): MainCategory | null => {
  switch (id) {
    case "men": return menCategories;
    case "women": return womenCategories;
    case "kids": return kidsCategories;
    case "home": return homeCategories;
    default: return null;
  }
};

// Visual subcategories for circular image display
export interface VisualSubcategory {
  id: string;
  name: string;
  image: string;
}

export const kidsVisualCategories: VisualSubcategory[] = [
  { id: "girls", name: "Girls", image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=150&h=150&fit=crop" },
  { id: "boys", name: "Boys", image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&h=150&fit=crop" },
  { id: "infants", name: "Infants", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=150&h=150&fit=crop" },
  { id: "teens", name: "Teens", image: "https://images.unsplash.com/photo-1529078155058-5d716f45d604?w=150&h=150&fit=crop" },
  { id: "add-ons", name: "Add-ons", image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=150&h=150&fit=crop" },
];

export const womenVisualCategories: VisualSubcategory[] = [
  { id: "tshirts", name: "T-shirts", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=150&h=150&fit=crop" },
  { id: "tops", name: "Tops", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=150&h=150&fit=crop" },
  { id: "dresses", name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150&h=150&fit=crop" },
  { id: "kurtas", name: "Kurtas", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=150&h=150&fit=crop" },
  { id: "kurta-sets", name: "Kurta Sets", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=150&h=150&fit=crop" },
];

export const menVisualCategories: VisualSubcategory[] = [
  { id: "tshirts", name: "T-shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop" },
  { id: "shirts", name: "Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=150&h=150&fit=crop" },
  { id: "jeans", name: "Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&h=150&fit=crop" },
  { id: "kurtas", name: "Kurtas", image: "https://images.unsplash.com/photo-1599662875272-64de8fd87506?w=150&h=150&fit=crop" },
  { id: "suits", name: "Suits", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=150&h=150&fit=crop" },
];

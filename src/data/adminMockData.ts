// Listing Portal Admin Dashboard Mock Data

export interface AdminStats {
  totalListings: number;
  activePackages: number;
  totalUsers: number;
  totalRevenue: number;
  featuredAdsCount: number;
  bestSellerAdsCount: number;
  topRankCount: number;
}

export const adminStats: AdminStats = {
  totalListings: 2547,
  activePackages: 156,
  totalUsers: 892,
  totalRevenue: 4847500,
  featuredAdsCount: 89,
  bestSellerAdsCount: 67,
  topRankCount: 45,
};

// Location Management
export interface State {
  id: string;
  name: string;
  cities: City[];
}

export interface City {
  id: string;
  name: string;
  stateId: string;
  areas: Area[];
}

export interface Area {
  id: string;
  name: string;
  cityId: string;
  pincode: string;
  listingCount: number;
}

export const states: State[] = [
  {
    id: "st1",
    name: "Maharashtra",
    cities: [
      {
        id: "city1",
        name: "Mumbai",
        stateId: "st1",
        areas: [
          { id: "area1", name: "Andheri", cityId: "city1", pincode: "400058", listingCount: 156 },
          { id: "area2", name: "Bandra", cityId: "city1", pincode: "400050", listingCount: 89 },
          { id: "area3", name: "Juhu", cityId: "city1", pincode: "400049", listingCount: 67 },
          { id: "area4", name: "Colaba", cityId: "city1", pincode: "400005", listingCount: 45 },
        ],
      },
      {
        id: "city2",
        name: "Pune",
        stateId: "st1",
        areas: [
          { id: "area5", name: "Kothrud", cityId: "city2", pincode: "411038", listingCount: 78 },
          { id: "area6", name: "Hinjewadi", cityId: "city2", pincode: "411057", listingCount: 92 },
          { id: "area7", name: "Wakad", cityId: "city2", pincode: "411057", listingCount: 54 },
        ],
      },
    ],
  },
  {
    id: "st2",
    name: "Karnataka",
    cities: [
      {
        id: "city3",
        name: "Bangalore",
        stateId: "st2",
        areas: [
          { id: "area8", name: "Koramangala", cityId: "city3", pincode: "560034", listingCount: 134 },
          { id: "area9", name: "Whitefield", cityId: "city3", pincode: "560066", listingCount: 178 },
          { id: "area10", name: "Indiranagar", cityId: "city3", pincode: "560038", listingCount: 89 },
        ],
      },
    ],
  },
  {
    id: "st3",
    name: "Delhi NCR",
    cities: [
      {
        id: "city4",
        name: "New Delhi",
        stateId: "st3",
        areas: [
          { id: "area11", name: "Connaught Place", cityId: "city4", pincode: "110001", listingCount: 234 },
          { id: "area12", name: "Karol Bagh", cityId: "city4", pincode: "110005", listingCount: 156 },
          { id: "area13", name: "Lajpat Nagar", cityId: "city4", pincode: "110024", listingCount: 98 },
        ],
      },
      {
        id: "city5",
        name: "Gurgaon",
        stateId: "st3",
        areas: [
          { id: "area14", name: "DLF Phase 1", cityId: "city5", pincode: "122002", listingCount: 189 },
          { id: "area15", name: "Sector 29", cityId: "city5", pincode: "122001", listingCount: 145 },
        ],
      },
    ],
  },
];

// Category Management - 3-Level Hierarchy
// Main Category → Sub-Category → Micro-Categories (Specific Items)

export interface MicroCategory {
  id: string;
  name: string;
  subCategoryId: string;
  listingCount: number;
}

export interface SubCategory {
  id: string;
  name: string;
  mainCategoryId: string;
  microCategories: MicroCategory[];
}

export interface MainCategory {
  id: string;
  name: string;
  icon: string;
  subCategories: SubCategory[];
}

export const mainCategories: MainCategory[] = [
  {
    id: "men",
    name: "Men",
    icon: "User",
    subCategories: [
      {
        id: "men-topwear",
        name: "Topwear",
        mainCategoryId: "men",
        microCategories: [
          { id: "men-tshirts", name: "T-Shirts", subCategoryId: "men-topwear", listingCount: 245 },
          { id: "men-casual-shirts", name: "Casual Shirts", subCategoryId: "men-topwear", listingCount: 178 },
          { id: "men-formal-shirts", name: "Formal Shirts", subCategoryId: "men-topwear", listingCount: 156 },
          { id: "men-sweatshirts", name: "Sweatshirts", subCategoryId: "men-topwear", listingCount: 89 },
          { id: "men-sweaters", name: "Sweaters", subCategoryId: "men-topwear", listingCount: 67 },
          { id: "men-jackets", name: "Jackets", subCategoryId: "men-topwear", listingCount: 134 },
          { id: "men-blazers", name: "Blazers & Coats", subCategoryId: "men-topwear", listingCount: 56 },
          { id: "men-waistcoats", name: "Waistcoats", subCategoryId: "men-topwear", listingCount: 34 },
        ],
      },
      {
        id: "men-bottomwear",
        name: "Bottomwear",
        mainCategoryId: "men",
        microCategories: [
          { id: "men-jeans", name: "Jeans", subCategoryId: "men-bottomwear", listingCount: 234 },
          { id: "men-casual-trousers", name: "Casual Trousers", subCategoryId: "men-bottomwear", listingCount: 167 },
          { id: "men-formal-trousers", name: "Formal Trousers", subCategoryId: "men-bottomwear", listingCount: 145 },
          { id: "men-shorts", name: "Shorts", subCategoryId: "men-bottomwear", listingCount: 89 },
          { id: "men-track-pants", name: "Track Pants & Joggers", subCategoryId: "men-bottomwear", listingCount: 112 },
          { id: "men-chinos", name: "Chinos", subCategoryId: "men-bottomwear", listingCount: 78 },
          { id: "men-3-4ths", name: "3/4ths", subCategoryId: "men-bottomwear", listingCount: 45 },
        ],
      },
      {
        id: "men-footwear",
        name: "Footwear",
        mainCategoryId: "men",
        microCategories: [
          { id: "men-casual-shoes", name: "Casual Shoes", subCategoryId: "men-footwear", listingCount: 189 },
          { id: "men-sneakers", name: "Sneakers", subCategoryId: "men-footwear", listingCount: 234 },
          { id: "men-sports-shoes", name: "Sports Shoes", subCategoryId: "men-footwear", listingCount: 178 },
          { id: "men-formal-shoes", name: "Formal Shoes", subCategoryId: "men-footwear", listingCount: 145 },
          { id: "men-sandals", name: "Sandals & Floaters", subCategoryId: "men-footwear", listingCount: 89 },
          { id: "men-flip-flops", name: "Flip Flops", subCategoryId: "men-footwear", listingCount: 67 },
          { id: "men-loafers", name: "Loafers", subCategoryId: "men-footwear", listingCount: 112 },
          { id: "men-boots", name: "Boots", subCategoryId: "men-footwear", listingCount: 56 },
        ],
      },
      {
        id: "men-ethnic",
        name: "Ethnic Wear",
        mainCategoryId: "men",
        microCategories: [
          { id: "men-kurtas", name: "Kurtas & Kurta Sets", subCategoryId: "men-ethnic", listingCount: 134 },
          { id: "men-sherwanis", name: "Sherwanis", subCategoryId: "men-ethnic", listingCount: 67 },
          { id: "men-nehru-jackets", name: "Nehru Jackets", subCategoryId: "men-ethnic", listingCount: 45 },
          { id: "men-ethnic-pyjamas", name: "Ethnic Pyjamas", subCategoryId: "men-ethnic", listingCount: 56 },
          { id: "men-dhotis", name: "Dhotis", subCategoryId: "men-ethnic", listingCount: 34 },
          { id: "men-pathani-suits", name: "Pathani Suits", subCategoryId: "men-ethnic", listingCount: 28 },
        ],
      },
      {
        id: "men-innerwear",
        name: "Innerwear",
        mainCategoryId: "men",
        microCategories: [
          { id: "men-briefs", name: "Briefs & Trunks", subCategoryId: "men-innerwear", listingCount: 156 },
          { id: "men-boxers", name: "Boxers", subCategoryId: "men-innerwear", listingCount: 134 },
          { id: "men-vests", name: "Vests", subCategoryId: "men-innerwear", listingCount: 89 },
          { id: "men-sleepwear", name: "Sleepwear & Loungewear", subCategoryId: "men-innerwear", listingCount: 112 },
          { id: "men-thermals", name: "Thermals", subCategoryId: "men-innerwear", listingCount: 67 },
          { id: "men-night-suits", name: "Night Suits", subCategoryId: "men-innerwear", listingCount: 45 },
        ],
      },
      {
        id: "men-accessories",
        name: "Accessories",
        mainCategoryId: "men",
        microCategories: [
          { id: "men-watches", name: "Watches", subCategoryId: "men-accessories", listingCount: 178 },
          { id: "men-sunglasses", name: "Sunglasses", subCategoryId: "men-accessories", listingCount: 145 },
          { id: "men-belts", name: "Belts", subCategoryId: "men-accessories", listingCount: 167 },
          { id: "men-wallets", name: "Wallets", subCategoryId: "men-accessories", listingCount: 189 },
          { id: "men-bags", name: "Bags & Backpacks", subCategoryId: "men-accessories", listingCount: 134 },
          { id: "men-ties", name: "Ties", subCategoryId: "men-accessories", listingCount: 78 },
          { id: "men-cufflinks", name: "Cufflinks", subCategoryId: "men-accessories", listingCount: 45 },
          { id: "men-gift-sets", name: "Accessory Gift Sets", subCategoryId: "men-accessories", listingCount: 56 },
          { id: "men-caps", name: "Caps", subCategoryId: "men-accessories", listingCount: 89 },
        ],
      },
    ],
  },
  {
    id: "women",
    name: "Women",
    icon: "Users",
    subCategories: [
      {
        id: "women-indian",
        name: "Indian Wear",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-kurtas", name: "Kurtas & Suits", subCategoryId: "women-indian", listingCount: 234 },
          { id: "women-ethnic-dresses", name: "Ethnic Dresses", subCategoryId: "women-indian", listingCount: 156 },
          { id: "women-salwars", name: "Salwars & Churidars", subCategoryId: "women-indian", listingCount: 145 },
          { id: "women-palazzos", name: "Palazzos", subCategoryId: "women-indian", listingCount: 112 },
          { id: "women-sarees", name: "Sarees", subCategoryId: "women-indian", listingCount: 189 },
          { id: "women-skirts-ethnic", name: "Skirts", subCategoryId: "women-indian", listingCount: 78 },
          { id: "women-lehngas", name: "Lehngas", subCategoryId: "women-indian", listingCount: 67 },
          { id: "women-blouses", name: "Blouses", subCategoryId: "women-indian", listingCount: 134 },
        ],
      },
      {
        id: "women-western",
        name: "Western Wear",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-dresses", name: "Dresses", subCategoryId: "women-western", listingCount: 267 },
          { id: "women-tops", name: "Tops", subCategoryId: "women-western", listingCount: 234 },
          { id: "women-tshirts", name: "T-shirts", subCategoryId: "women-western", listingCount: 189 },
          { id: "women-jeans", name: "Jeans", subCategoryId: "women-western", listingCount: 178 },
          { id: "women-trousers", name: "Trousers & Capris", subCategoryId: "women-western", listingCount: 145 },
          { id: "women-shorts", name: "Shorts & Skirts", subCategoryId: "women-western", listingCount: 112 },
          { id: "women-coords", name: "Co-ords", subCategoryId: "women-western", listingCount: 89 },
          { id: "women-jumpsuits", name: "Jumpsuits", subCategoryId: "women-western", listingCount: 67 },
          { id: "women-shrugs", name: "Shrugs", subCategoryId: "women-western", listingCount: 56 },
        ],
      },
      {
        id: "women-footwear",
        name: "Footwear",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-flats", name: "Flats", subCategoryId: "women-footwear", listingCount: 234 },
          { id: "women-heels", name: "Heels", subCategoryId: "women-footwear", listingCount: 189 },
          { id: "women-casual-shoes", name: "Casual Shoes", subCategoryId: "women-footwear", listingCount: 156 },
          { id: "women-sneakers", name: "Sneakers", subCategoryId: "women-footwear", listingCount: 134 },
          { id: "women-sports-shoes", name: "Sports Shoes", subCategoryId: "women-footwear", listingCount: 112 },
          { id: "women-floaters", name: "Floaters", subCategoryId: "women-footwear", listingCount: 78 },
          { id: "women-boots", name: "Boots", subCategoryId: "women-footwear", listingCount: 67 },
          { id: "women-gladiators", name: "Gladiators", subCategoryId: "women-footwear", listingCount: 45 },
          { id: "women-kolhapuris", name: "Kolhapuris", subCategoryId: "women-footwear", listingCount: 56 },
        ],
      },
      {
        id: "women-lingerie",
        name: "Lingerie",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-bras", name: "Bras & Panties", subCategoryId: "women-lingerie", listingCount: 234 },
          { id: "women-nightwear", name: "Nightwear & Nighties", subCategoryId: "women-lingerie", listingCount: 156 },
          { id: "women-shapewear", name: "Shapewear", subCategoryId: "women-lingerie", listingCount: 89 },
          { id: "women-camisoles", name: "Camisoles & Slips", subCategoryId: "women-lingerie", listingCount: 67 },
          { id: "women-robes", name: "Robes", subCategoryId: "women-lingerie", listingCount: 45 },
          { id: "women-swimwear", name: "Swimwear", subCategoryId: "women-lingerie", listingCount: 78 },
        ],
      },
      {
        id: "women-beauty",
        name: "Beauty",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-makeup", name: "Makeup", subCategoryId: "women-beauty", listingCount: 345 },
          { id: "women-skincare", name: "Skincare", subCategoryId: "women-beauty", listingCount: 278 },
          { id: "women-haircare", name: "Haircare", subCategoryId: "women-beauty", listingCount: 189 },
          { id: "women-fragrances", name: "Fragrances", subCategoryId: "women-beauty", listingCount: 156 },
          { id: "women-bath-body", name: "Bath & Body", subCategoryId: "women-beauty", listingCount: 134 },
          { id: "women-beauty-appliances", name: "Beauty Appliances", subCategoryId: "women-beauty", listingCount: 89 },
          { id: "women-nail-polish", name: "Nail Polish", subCategoryId: "women-beauty", listingCount: 112 },
        ],
      },
      {
        id: "women-jewellery",
        name: "Jewellery",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-fashion-jewellery", name: "Fashion Jewellery", subCategoryId: "women-jewellery", listingCount: 267 },
          { id: "women-fine-jewellery", name: "Fine Jewellery", subCategoryId: "women-jewellery", listingCount: 145 },
          { id: "women-silver-jewellery", name: "Silver Jewellery", subCategoryId: "women-jewellery", listingCount: 189 },
          { id: "women-earrings", name: "Earrings", subCategoryId: "women-jewellery", listingCount: 234 },
          { id: "women-necklaces", name: "Necklaces", subCategoryId: "women-jewellery", listingCount: 178 },
          { id: "women-rings", name: "Rings", subCategoryId: "women-jewellery", listingCount: 156 },
          { id: "women-bangles", name: "Bangles", subCategoryId: "women-jewellery", listingCount: 134 },
        ],
      },
      {
        id: "women-accessories",
        name: "Accessories",
        mainCategoryId: "women",
        microCategories: [
          { id: "women-handbags", name: "Handbags", subCategoryId: "women-accessories", listingCount: 234 },
          { id: "women-sling-bags", name: "Sling Bags", subCategoryId: "women-accessories", listingCount: 178 },
          { id: "women-wallets", name: "Wallets", subCategoryId: "women-accessories", listingCount: 145 },
          { id: "women-watches", name: "Watches", subCategoryId: "women-accessories", listingCount: 189 },
          { id: "women-sunglasses", name: "Sunglasses", subCategoryId: "women-accessories", listingCount: 156 },
          { id: "women-hair-accessories", name: "Hair Accessories", subCategoryId: "women-accessories", listingCount: 112 },
          { id: "women-scarves", name: "Scarves", subCategoryId: "women-accessories", listingCount: 89 },
          { id: "women-stoles", name: "Stoles", subCategoryId: "women-accessories", listingCount: 67 },
        ],
      },
    ],
  },
  {
    id: "kids",
    name: "Kids",
    icon: "Baby",
    subCategories: [
      {
        id: "kids-boys",
        name: "Boys Clothing",
        mainCategoryId: "kids",
        microCategories: [
          { id: "kids-boys-tshirts", name: "T-Shirts", subCategoryId: "kids-boys", listingCount: 189 },
          { id: "kids-boys-shirts", name: "Shirts", subCategoryId: "kids-boys", listingCount: 145 },
          { id: "kids-boys-shorts", name: "Shorts", subCategoryId: "kids-boys", listingCount: 134 },
          { id: "kids-boys-jeans", name: "Jeans", subCategoryId: "kids-boys", listingCount: 156 },
          { id: "kids-boys-trousers", name: "Trousers", subCategoryId: "kids-boys", listingCount: 112 },
          { id: "kids-boys-clothing-sets", name: "Clothing Sets", subCategoryId: "kids-boys", listingCount: 178 },
          { id: "kids-boys-ethnic", name: "Ethnic Wear", subCategoryId: "kids-boys", listingCount: 89 },
          { id: "kids-boys-party", name: "Party Wear", subCategoryId: "kids-boys", listingCount: 67 },
          { id: "kids-boys-innerwear", name: "Innerwear", subCategoryId: "kids-boys", listingCount: 78 },
        ],
      },
      {
        id: "kids-girls",
        name: "Girls Clothing",
        mainCategoryId: "kids",
        microCategories: [
          { id: "kids-girls-dresses", name: "Dresses", subCategoryId: "kids-girls", listingCount: 234 },
          { id: "kids-girls-tops", name: "Tops", subCategoryId: "kids-girls", listingCount: 178 },
          { id: "kids-girls-tshirts", name: "T-shirts", subCategoryId: "kids-girls", listingCount: 156 },
          { id: "kids-girls-clothing-sets", name: "Clothing Sets", subCategoryId: "kids-girls", listingCount: 189 },
          { id: "kids-girls-ethnic", name: "Ethnic Wear", subCategoryId: "kids-girls", listingCount: 134 },
          { id: "kids-girls-skirts", name: "Skirts", subCategoryId: "kids-girls", listingCount: 112 },
          { id: "kids-girls-jumpsuits", name: "Shorts & Jumpsuits", subCategoryId: "kids-girls", listingCount: 89 },
          { id: "kids-girls-innerwear", name: "Innerwear", subCategoryId: "kids-girls", listingCount: 67 },
        ],
      },
      {
        id: "kids-footwear",
        name: "Footwear",
        mainCategoryId: "kids",
        microCategories: [
          { id: "kids-casual-shoes", name: "Casual Shoes", subCategoryId: "kids-footwear", listingCount: 178 },
          { id: "kids-flipflops", name: "Flipflops", subCategoryId: "kids-footwear", listingCount: 134 },
          { id: "kids-sports-shoes", name: "Sports Shoes", subCategoryId: "kids-footwear", listingCount: 156 },
          { id: "kids-flats", name: "Flats", subCategoryId: "kids-footwear", listingCount: 112 },
          { id: "kids-sandals", name: "Sandals", subCategoryId: "kids-footwear", listingCount: 145 },
          { id: "kids-school-shoes", name: "School Shoes", subCategoryId: "kids-footwear", listingCount: 189 },
          { id: "kids-boots", name: "Boots", subCategoryId: "kids-footwear", listingCount: 67 },
        ],
      },
      {
        id: "kids-infants",
        name: "Infants",
        mainCategoryId: "kids",
        microCategories: [
          { id: "kids-rompers", name: "Rompers & Onesies", subCategoryId: "kids-infants", listingCount: 167 },
          { id: "kids-infant-clothing-sets", name: "Clothing Sets", subCategoryId: "kids-infants", listingCount: 145 },
          { id: "kids-infant-tshirts", name: "T-shirts & Tops", subCategoryId: "kids-infants", listingCount: 112 },
          { id: "kids-infant-bottomwear", name: "Bottomwear", subCategoryId: "kids-infants", listingCount: 89 },
          { id: "kids-winter-wear", name: "Winter Wear", subCategoryId: "kids-infants", listingCount: 78 },
          { id: "kids-bibs", name: "Bibs", subCategoryId: "kids-infants", listingCount: 56 },
          { id: "kids-booties", name: "Booties", subCategoryId: "kids-infants", listingCount: 67 },
        ],
      },
      {
        id: "kids-accessories",
        name: "Accessories",
        mainCategoryId: "kids",
        microCategories: [
          { id: "kids-bags", name: "Bags & Backpacks", subCategoryId: "kids-accessories", listingCount: 156 },
          { id: "kids-watches", name: "Watches", subCategoryId: "kids-accessories", listingCount: 89 },
          { id: "kids-jewellery", name: "Jewellery & Hair Accessories", subCategoryId: "kids-accessories", listingCount: 112 },
          { id: "kids-sunglasses", name: "Sunglasses", subCategoryId: "kids-accessories", listingCount: 67 },
          { id: "kids-caps", name: "Caps", subCategoryId: "kids-accessories", listingCount: 78 },
          { id: "kids-soft-toys", name: "Soft Toys", subCategoryId: "kids-accessories", listingCount: 134 },
        ],
      },
    ],
  },
  {
    id: "home",
    name: "Home",
    icon: "Home",
    subCategories: [
      {
        id: "home-bed",
        name: "Bed",
        mainCategoryId: "home",
        microCategories: [
          { id: "home-bedsheets", name: "Bed Sheets", subCategoryId: "home-bed", listingCount: 234 },
          { id: "home-bedding-sets", name: "Bedding Sets", subCategoryId: "home-bed", listingCount: 178 },
          { id: "home-blankets", name: "Blankets", subCategoryId: "home-bed", listingCount: 145 },
          { id: "home-quilts", name: "Quilts & Dohars", subCategoryId: "home-bed", listingCount: 112 },
          { id: "home-pillows", name: "Pillows & Covers", subCategoryId: "home-bed", listingCount: 167 },
          { id: "home-bed-covers", name: "Bed Covers", subCategoryId: "home-bed", listingCount: 89 },
        ],
      },
      {
        id: "home-bath",
        name: "Bath",
        mainCategoryId: "home",
        microCategories: [
          { id: "home-bath-towels", name: "Bath Towels", subCategoryId: "home-bath", listingCount: 189 },
          { id: "home-hand-towels", name: "Hand & Face Towels", subCategoryId: "home-bath", listingCount: 134 },
          { id: "home-bath-robes", name: "Bath Robes", subCategoryId: "home-bath", listingCount: 67 },
          { id: "home-bathroom-accessories", name: "Bathroom Accessories", subCategoryId: "home-bath", listingCount: 112 },
          { id: "home-bath-mats", name: "Mats", subCategoryId: "home-bath", listingCount: 89 },
          { id: "home-shower-curtains", name: "Shower Curtains", subCategoryId: "home-bath", listingCount: 56 },
        ],
      },
      {
        id: "home-decor",
        name: "Décor",
        mainCategoryId: "home",
        microCategories: [
          { id: "home-plants", name: "Plants & Planters", subCategoryId: "home-decor", listingCount: 178 },
          { id: "home-lamps", name: "Lamps & Lighting", subCategoryId: "home-decor", listingCount: 156 },
          { id: "home-wall-decor", name: "Wall Décor", subCategoryId: "home-decor", listingCount: 189 },
          { id: "home-clocks", name: "Clocks", subCategoryId: "home-decor", listingCount: 112 },
          { id: "home-cushions", name: "Cushions", subCategoryId: "home-decor", listingCount: 145 },
          { id: "home-wall-shelves", name: "Wall Shelves", subCategoryId: "home-decor", listingCount: 89 },
          { id: "home-mirrors", name: "Mirrors", subCategoryId: "home-decor", listingCount: 67 },
        ],
      },
      {
        id: "home-kitchen",
        name: "Kitchen",
        mainCategoryId: "home",
        microCategories: [
          { id: "home-dinnerware", name: "Dinnerware", subCategoryId: "home-kitchen", listingCount: 156 },
          { id: "home-cups-mugs", name: "Cups & Mugs", subCategoryId: "home-kitchen", listingCount: 178 },
          { id: "home-kitchen-storage", name: "Kitchen Storage", subCategoryId: "home-kitchen", listingCount: 134 },
          { id: "home-table-linen", name: "Table Linen", subCategoryId: "home-kitchen", listingCount: 89 },
          { id: "home-cookware", name: "Cookware", subCategoryId: "home-kitchen", listingCount: 112 },
          { id: "home-bakeware", name: "Bakeware", subCategoryId: "home-kitchen", listingCount: 67 },
        ],
      },
      {
        id: "home-storage",
        name: "Storage",
        mainCategoryId: "home",
        microCategories: [
          { id: "home-organizers", name: "Organizers", subCategoryId: "home-storage", listingCount: 145 },
          { id: "home-hooks-holders", name: "Hooks & Holders", subCategoryId: "home-storage", listingCount: 112 },
          { id: "home-laundry-bags", name: "Laundry Bags", subCategoryId: "home-storage", listingCount: 89 },
          { id: "home-shoe-racks", name: "Shoe Racks", subCategoryId: "home-storage", listingCount: 78 },
        ],
      },
    ],
  },
  {
    id: "beauty",
    name: "Beauty",
    icon: "Sparkles",
    subCategories: [
      {
        id: "beauty-makeup",
        name: "Makeup",
        mainCategoryId: "beauty",
        microCategories: [
          { id: "beauty-lipstick", name: "Lipstick", subCategoryId: "beauty-makeup", listingCount: 289 },
          { id: "beauty-lip-gloss", name: "Lip Gloss", subCategoryId: "beauty-makeup", listingCount: 178 },
          { id: "beauty-mascara", name: "Mascara", subCategoryId: "beauty-makeup", listingCount: 156 },
          { id: "beauty-eyeliner", name: "Eyeliner", subCategoryId: "beauty-makeup", listingCount: 189 },
          { id: "beauty-foundation", name: "Foundation", subCategoryId: "beauty-makeup", listingCount: 234 },
          { id: "beauty-primer", name: "Primer", subCategoryId: "beauty-makeup", listingCount: 112 },
          { id: "beauty-nail-polish", name: "Nail Polish", subCategoryId: "beauty-makeup", listingCount: 145 },
          { id: "beauty-blush", name: "Blush", subCategoryId: "beauty-makeup", listingCount: 134 },
          { id: "beauty-palettes", name: "Palettes", subCategoryId: "beauty-makeup", listingCount: 89 },
        ],
      },
      {
        id: "beauty-skincare",
        name: "Skincare",
        mainCategoryId: "beauty",
        microCategories: [
          { id: "beauty-face-wash", name: "Face Wash", subCategoryId: "beauty-skincare", listingCount: 234 },
          { id: "beauty-cleanser", name: "Cleanser", subCategoryId: "beauty-skincare", listingCount: 178 },
          { id: "beauty-moisturizer", name: "Moisturizer", subCategoryId: "beauty-skincare", listingCount: 189 },
          { id: "beauty-sunscreen", name: "Sunscreen", subCategoryId: "beauty-skincare", listingCount: 156 },
          { id: "beauty-serum", name: "Serum", subCategoryId: "beauty-skincare", listingCount: 145 },
          { id: "beauty-face-masks", name: "Face Masks", subCategoryId: "beauty-skincare", listingCount: 112 },
          { id: "beauty-toners", name: "Toners", subCategoryId: "beauty-skincare", listingCount: 89 },
          { id: "beauty-lip-balm", name: "Lip Balm", subCategoryId: "beauty-skincare", listingCount: 134 },
        ],
      },
      {
        id: "beauty-haircare",
        name: "Haircare",
        mainCategoryId: "beauty",
        microCategories: [
          { id: "beauty-shampoo", name: "Shampoo", subCategoryId: "beauty-haircare", listingCount: 267 },
          { id: "beauty-conditioner", name: "Conditioner", subCategoryId: "beauty-haircare", listingCount: 189 },
          { id: "beauty-hair-oil", name: "Hair Oil", subCategoryId: "beauty-haircare", listingCount: 156 },
          { id: "beauty-hair-serum", name: "Hair Serum", subCategoryId: "beauty-haircare", listingCount: 134 },
          { id: "beauty-hair-color", name: "Hair Color", subCategoryId: "beauty-haircare", listingCount: 112 },
          { id: "beauty-hair-tools", name: "Hair Tools", subCategoryId: "beauty-haircare", listingCount: 89 },
          { id: "beauty-hair-extensions", name: "Hair Extensions", subCategoryId: "beauty-haircare", listingCount: 67 },
        ],
      },
      {
        id: "beauty-fragrances",
        name: "Fragrances",
        mainCategoryId: "beauty",
        microCategories: [
          { id: "beauty-perfume", name: "Perfume (EDP/EDT)", subCategoryId: "beauty-fragrances", listingCount: 234 },
          { id: "beauty-deodorants", name: "Deodorants", subCategoryId: "beauty-fragrances", listingCount: 189 },
          { id: "beauty-body-mist", name: "Body Mist", subCategoryId: "beauty-fragrances", listingCount: 156 },
          { id: "beauty-cologne", name: "Cologne", subCategoryId: "beauty-fragrances", listingCount: 112 },
          { id: "beauty-roll-ons", name: "Roll-ons", subCategoryId: "beauty-fragrances", listingCount: 89 },
        ],
      },
    ],
  },
  {
    id: "gadgets",
    name: "Gadgets",
    icon: "Smartphone",
    subCategories: [
      {
        id: "gadgets-wearables",
        name: "Wearables",
        mainCategoryId: "gadgets",
        microCategories: [
          { id: "gadgets-smart-watches", name: "Smart Watches", subCategoryId: "gadgets-wearables", listingCount: 234 },
          { id: "gadgets-fitness-bands", name: "Fitness Bands", subCategoryId: "gadgets-wearables", listingCount: 178 },
          { id: "gadgets-smart-rings", name: "Smart Rings", subCategoryId: "gadgets-wearables", listingCount: 56 },
        ],
      },
      {
        id: "gadgets-audio",
        name: "Audio",
        mainCategoryId: "gadgets",
        microCategories: [
          { id: "gadgets-headphones", name: "Headphones", subCategoryId: "gadgets-audio", listingCount: 267 },
          { id: "gadgets-earphones", name: "Earphones", subCategoryId: "gadgets-audio", listingCount: 234 },
          { id: "gadgets-tws", name: "TWS (Earbuds)", subCategoryId: "gadgets-audio", listingCount: 189 },
          { id: "gadgets-speakers", name: "Bluetooth Speakers", subCategoryId: "gadgets-audio", listingCount: 156 },
        ],
      },
      {
        id: "gadgets-mobile",
        name: "Mobile Acc",
        mainCategoryId: "gadgets",
        microCategories: [
          { id: "gadgets-power-banks", name: "Power Banks", subCategoryId: "gadgets-mobile", listingCount: 189 },
          { id: "gadgets-phone-cases", name: "Phone Cases", subCategoryId: "gadgets-mobile", listingCount: 234 },
          { id: "gadgets-charging-cables", name: "Charging Cables", subCategoryId: "gadgets-mobile", listingCount: 156 },
        ],
      },
    ],
  },
];

// Legacy export for backward compatibility
export const superCategories = mainCategories.map(main => ({
  id: main.id,
  name: main.name,
  categories: main.subCategories.map(sub => ({
    id: sub.id,
    name: sub.name,
    superCategoryId: main.id,
    subcategories: sub.microCategories.map(micro => ({
      id: micro.id,
      name: micro.name,
      categoryId: sub.id,
      listingCount: micro.listingCount,
    })),
  })),
}));

// Listing Management
export interface Listing {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  type: "product" | "service" | "item";
  categoryId: string;
  subcategoryId: string;
  userId: string;
  userName: string;
  areaId: string;
  areaName: string;
  cityName: string;
  status: "active" | "expired" | "pending" | "rejected";
  packageApplied: boolean;
  packageId: string | null;
  isFeatured: boolean;
  isBestSeller: boolean;
  isTopRank: boolean;
  views: number;
  inquiries: number;
  priority: number;
  createdAt: string;
  expiresAt: string;
}

export const listings: Listing[] = [
  {
    id: "l1",
    title: "Gold Chain Necklace - Premium Quality",
    description: "Beautiful 22K gold chain necklace",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop",
    price: 24999,
    type: "product",
    categoryId: "c1",
    subcategoryId: "sub1",
    userId: "u1",
    userName: "Rahul Sharma",
    areaId: "area1",
    areaName: "Andheri",
    cityName: "Mumbai",
    status: "active",
    packageApplied: true,
    packageId: "pkg2",
    isFeatured: true,
    isBestSeller: true,
    isTopRank: false,
    views: 1234,
    inquiries: 45,
    priority: 1,
    createdAt: "2024-01-15",
    expiresAt: "2024-02-15",
  },
  {
    id: "l2",
    title: "Designer Leather Handbag",
    description: "Premium leather handbag with multiple compartments",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop",
    price: 4599,
    type: "product",
    categoryId: "c2",
    subcategoryId: "sub5",
    userId: "u2",
    userName: "Priya Patel",
    areaId: "area8",
    areaName: "Koramangala",
    cityName: "Bangalore",
    status: "active",
    packageApplied: true,
    packageId: "pkg3",
    isFeatured: true,
    isBestSeller: false,
    isTopRank: true,
    views: 987,
    inquiries: 34,
    priority: 2,
    createdAt: "2024-01-20",
    expiresAt: "2024-02-20",
  },
  {
    id: "l3",
    title: "Smart Fitness Watch",
    description: "Advanced fitness tracking smartwatch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
    price: 8999,
    type: "product",
    categoryId: "c3",
    subcategoryId: "sub9",
    userId: "u3",
    userName: "Amit Kumar",
    areaId: "area11",
    areaName: "Connaught Place",
    cityName: "New Delhi",
    status: "active",
    packageApplied: false,
    packageId: null,
    isFeatured: false,
    isBestSeller: false,
    isTopRank: false,
    views: 456,
    inquiries: 12,
    priority: 10,
    createdAt: "2024-01-22",
    expiresAt: "2024-02-22",
  },
  {
    id: "l4",
    title: "Vintage Pearl Earrings",
    description: "Handcrafted vintage pearl earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&h=200&fit=crop",
    price: 1899,
    type: "product",
    categoryId: "c1",
    subcategoryId: "sub2",
    userId: "u4",
    userName: "Sneha Reddy",
    areaId: "area5",
    areaName: "Kothrud",
    cityName: "Pune",
    status: "expired",
    packageApplied: true,
    packageId: "pkg1",
    isFeatured: false,
    isBestSeller: true,
    isTopRank: false,
    views: 678,
    inquiries: 23,
    priority: 5,
    createdAt: "2023-12-15",
    expiresAt: "2024-01-15",
  },
  {
    id: "l5",
    title: "Mobile Phone Case Collection",
    description: "Premium cases for all phone models",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=200&h=200&fit=crop",
    price: 499,
    type: "product",
    categoryId: "c4",
    subcategoryId: "sub10",
    userId: "u1",
    userName: "Rahul Sharma",
    areaId: "area1",
    areaName: "Andheri",
    cityName: "Mumbai",
    status: "pending",
    packageApplied: false,
    packageId: null,
    isFeatured: false,
    isBestSeller: false,
    isTopRank: false,
    views: 0,
    inquiries: 0,
    priority: 100,
    createdAt: "2024-01-30",
    expiresAt: "2024-02-28",
  },
];

// Package / Plan Management
export interface Package {
  id: string;
  name: string;
  price: number;
  validity: number; // days
  listingLimit: number;
  featuredAds: boolean;
  featuredAdsCount: number;
  bestSellerOption: boolean;
  bestSellerCount: number;
  topRankOption: boolean;
  topRankCount: number;
  features: string[];
  isEnabled: boolean;
  isPopular: boolean;
  subscriberCount: number;
  totalRevenue: number;
}

export const packages: Package[] = [
  {
    id: "pkg1",
    name: "Starter",
    price: 499,
    validity: 30,
    listingLimit: 5,
    featuredAds: false,
    featuredAdsCount: 0,
    bestSellerOption: false,
    bestSellerCount: 0,
    topRankOption: false,
    topRankCount: 0,
    features: ["Up to 5 listings", "30 days validity", "Basic visibility", "Email support"],
    isEnabled: true,
    isPopular: false,
    subscriberCount: 156,
    totalRevenue: 77844,
  },
  {
    id: "pkg2",
    name: "Growth",
    price: 1499,
    validity: 30,
    listingLimit: 25,
    featuredAds: true,
    featuredAdsCount: 5,
    bestSellerOption: true,
    bestSellerCount: 3,
    topRankOption: false,
    topRankCount: 0,
    features: ["Up to 25 listings", "30 days validity", "5 Featured Ads", "3 Best Seller spots", "Priority support", "Analytics dashboard"],
    isEnabled: true,
    isPopular: true,
    subscriberCount: 234,
    totalRevenue: 350766,
  },
  {
    id: "pkg3",
    name: "Pro",
    price: 2999,
    validity: 30,
    listingLimit: 100,
    featuredAds: true,
    featuredAdsCount: 15,
    bestSellerOption: true,
    bestSellerCount: 10,
    topRankOption: true,
    topRankCount: 5,
    features: ["Up to 100 listings", "30 days validity", "15 Featured Ads", "10 Best Seller spots", "5 Top Rank spots", "24/7 Premium support", "Advanced analytics", "Dedicated account manager"],
    isEnabled: true,
    isPopular: false,
    subscriberCount: 89,
    totalRevenue: 266911,
  },
  {
    id: "pkg4",
    name: "Enterprise",
    price: 9999,
    validity: 90,
    listingLimit: 500,
    featuredAds: true,
    featuredAdsCount: 50,
    bestSellerOption: true,
    bestSellerCount: 30,
    topRankOption: true,
    topRankCount: 20,
    features: ["Unlimited listings", "90 days validity", "50 Featured Ads", "30 Best Seller spots", "20 Top Rank spots", "White-glove support", "Custom integrations", "API access"],
    isEnabled: true,
    isPopular: false,
    subscriberCount: 23,
    totalRevenue: 229977,
  },
];

// User Management
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  areaId: string;
  areaName: string;
  cityName: string;
  status: "active" | "inactive" | "blocked";
  totalListings: number;
  activeListings: number;
  packageId: string | null;
  packageName: string | null;
  packageExpiresAt: string | null;
  walletBalance: number;
  joinedAt: string;
}

export const users: User[] = [
  {
    id: "u1",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    businessName: "Rahul's Accessories",
    areaId: "area1",
    areaName: "Andheri",
    cityName: "Mumbai",
    status: "active",
    totalListings: 45,
    activeListings: 38,
    packageId: "pkg2",
    packageName: "Growth",
    packageExpiresAt: "2024-02-15",
    walletBalance: 4500,
    joinedAt: "2023-06-15",
  },
  {
    id: "u2",
    name: "Priya Patel",
    email: "priya@example.com",
    phone: "+91 87654 32109",
    businessName: "Priya Fashion Hub",
    areaId: "area8",
    areaName: "Koramangala",
    cityName: "Bangalore",
    status: "active",
    totalListings: 78,
    activeListings: 65,
    packageId: "pkg3",
    packageName: "Pro",
    packageExpiresAt: "2024-02-20",
    walletBalance: 12500,
    joinedAt: "2023-08-20",
  },
  {
    id: "u3",
    name: "Amit Kumar",
    email: "amit@example.com",
    phone: "+91 76543 21098",
    businessName: "Kumar Electronics",
    areaId: "area11",
    areaName: "Connaught Place",
    cityName: "New Delhi",
    status: "active",
    totalListings: 23,
    activeListings: 20,
    packageId: "pkg1",
    packageName: "Starter",
    packageExpiresAt: "2024-01-30",
    walletBalance: 800,
    joinedAt: "2024-01-05",
  },
  {
    id: "u4",
    name: "Sneha Reddy",
    email: "sneha@example.com",
    phone: "+91 65432 10987",
    businessName: "Sneha Jewels",
    areaId: "area5",
    areaName: "Kothrud",
    cityName: "Pune",
    status: "inactive",
    totalListings: 12,
    activeListings: 0,
    packageId: null,
    packageName: null,
    packageExpiresAt: null,
    walletBalance: 200,
    joinedAt: "2023-09-10",
  },
  {
    id: "u5",
    name: "Vikram Joshi",
    email: "vikram@example.com",
    phone: "+91 54321 09876",
    businessName: "VJ Collections",
    areaId: "area14",
    areaName: "DLF Phase 1",
    cityName: "Gurgaon",
    status: "blocked",
    totalListings: 8,
    activeListings: 0,
    packageId: null,
    packageName: null,
    packageExpiresAt: null,
    walletBalance: 0,
    joinedAt: "2023-10-15",
  },
];

// Advertisement Management
export interface Advertisement {
  id: string;
  listingId: string;
  listingTitle: string;
  userId: string;
  userName: string;
  type: "featured" | "bestseller" | "toprank";
  priority: number;
  impressions: number;
  clicks: number;
  ctr: number;
  status: "active" | "paused" | "expired";
  startDate: string;
  endDate: string;
}

export const advertisements: Advertisement[] = [
  {
    id: "ad1",
    listingId: "l1",
    listingTitle: "Gold Chain Necklace - Premium Quality",
    userId: "u1",
    userName: "Rahul Sharma",
    type: "featured",
    priority: 1,
    impressions: 12500,
    clicks: 890,
    ctr: 7.12,
    status: "active",
    startDate: "2024-01-15",
    endDate: "2024-02-15",
  },
  {
    id: "ad2",
    listingId: "l2",
    listingTitle: "Designer Leather Handbag",
    userId: "u2",
    userName: "Priya Patel",
    type: "toprank",
    priority: 1,
    impressions: 9800,
    clicks: 567,
    ctr: 5.79,
    status: "active",
    startDate: "2024-01-20",
    endDate: "2024-02-20",
  },
  {
    id: "ad3",
    listingId: "l1",
    listingTitle: "Gold Chain Necklace - Premium Quality",
    userId: "u1",
    userName: "Rahul Sharma",
    type: "bestseller",
    priority: 2,
    impressions: 8700,
    clicks: 456,
    ctr: 5.24,
    status: "active",
    startDate: "2024-01-15",
    endDate: "2024-02-15",
  },
  {
    id: "ad4",
    listingId: "l4",
    listingTitle: "Vintage Pearl Earrings",
    userId: "u4",
    userName: "Sneha Reddy",
    type: "bestseller",
    priority: 3,
    impressions: 5600,
    clicks: 234,
    ctr: 4.18,
    status: "expired",
    startDate: "2023-12-15",
    endDate: "2024-01-15",
  },
];

// Order Management
export interface Order {
  id: string;
  orderId: string;
  userId: string;
  userName: string;
  userEmail: string;
  packageId: string;
  packageName: string;
  amount: number;
  discount: number;
  finalAmount: number;
  paymentMethod: "upi" | "card" | "netbanking" | "wallet";
  paymentStatus: "pending" | "success" | "failed" | "refunded";
  status: "pending" | "confirmed" | "cancelled";
  invoiceNumber: string;
  createdAt: string;
}

export const orders: Order[] = [
  {
    id: "ord1",
    orderId: "ORD-2024-001",
    userId: "u1",
    userName: "Rahul Sharma",
    userEmail: "rahul@example.com",
    packageId: "pkg2",
    packageName: "Growth",
    amount: 1499,
    discount: 0,
    finalAmount: 1499,
    paymentMethod: "upi",
    paymentStatus: "success",
    status: "confirmed",
    invoiceNumber: "INV-2024-001",
    createdAt: "2024-01-15",
  },
  {
    id: "ord2",
    orderId: "ORD-2024-002",
    userId: "u2",
    userName: "Priya Patel",
    userEmail: "priya@example.com",
    packageId: "pkg3",
    packageName: "Pro",
    amount: 2999,
    discount: 299,
    finalAmount: 2700,
    paymentMethod: "card",
    paymentStatus: "success",
    status: "confirmed",
    invoiceNumber: "INV-2024-002",
    createdAt: "2024-01-20",
  },
  {
    id: "ord3",
    orderId: "ORD-2024-003",
    userId: "u3",
    userName: "Amit Kumar",
    userEmail: "amit@example.com",
    packageId: "pkg1",
    packageName: "Starter",
    amount: 499,
    discount: 0,
    finalAmount: 499,
    paymentMethod: "netbanking",
    paymentStatus: "pending",
    status: "pending",
    invoiceNumber: "INV-2024-003",
    createdAt: "2024-01-30",
  },
  {
    id: "ord4",
    orderId: "ORD-2024-004",
    userId: "u5",
    userName: "Vikram Joshi",
    userEmail: "vikram@example.com",
    packageId: "pkg2",
    packageName: "Growth",
    amount: 1499,
    discount: 0,
    finalAmount: 1499,
    paymentMethod: "wallet",
    paymentStatus: "failed",
    status: "cancelled",
    invoiceNumber: "INV-2024-004",
    createdAt: "2024-01-25",
  },
];

// Transaction History
export interface Transaction {
  id: string;
  transactionId: string;
  type: "credit" | "debit" | "refund";
  category: "package_purchase" | "wallet_topup" | "payout" | "refund" | "commission";
  amount: number;
  userId: string;
  userName: string;
  packageId: string | null;
  packageName: string | null;
  status: "completed" | "pending" | "failed";
  method: "upi" | "card" | "netbanking" | "wallet" | "bank_transfer";
  description: string;
  createdAt: string;
}

export const transactions: Transaction[] = [
  {
    id: "t1",
    transactionId: "TXN-2024-001",
    type: "credit",
    category: "package_purchase",
    amount: 1499,
    userId: "u1",
    userName: "Rahul Sharma",
    packageId: "pkg2",
    packageName: "Growth",
    status: "completed",
    method: "upi",
    description: "Package purchase - Growth Plan",
    createdAt: "2024-01-15 10:30",
  },
  {
    id: "t2",
    transactionId: "TXN-2024-002",
    type: "credit",
    category: "package_purchase",
    amount: 2700,
    userId: "u2",
    userName: "Priya Patel",
    packageId: "pkg3",
    packageName: "Pro",
    status: "completed",
    method: "card",
    description: "Package purchase - Pro Plan (10% discount applied)",
    createdAt: "2024-01-20 14:15",
  },
  {
    id: "t3",
    transactionId: "TXN-2024-003",
    type: "credit",
    category: "wallet_topup",
    amount: 5000,
    userId: "u1",
    userName: "Rahul Sharma",
    packageId: null,
    packageName: null,
    status: "completed",
    method: "netbanking",
    description: "Wallet top-up",
    createdAt: "2024-01-22 09:45",
  },
  {
    id: "t4",
    transactionId: "TXN-2024-004",
    type: "debit",
    category: "refund",
    amount: 1499,
    userId: "u5",
    userName: "Vikram Joshi",
    packageId: "pkg2",
    packageName: "Growth",
    status: "completed",
    method: "bank_transfer",
    description: "Refund for failed transaction",
    createdAt: "2024-01-26 16:00",
  },
  {
    id: "t5",
    transactionId: "TXN-2024-005",
    type: "credit",
    category: "package_purchase",
    amount: 499,
    userId: "u3",
    userName: "Amit Kumar",
    packageId: "pkg1",
    packageName: "Starter",
    status: "pending",
    method: "netbanking",
    description: "Package purchase - Starter Plan",
    createdAt: "2024-01-30 11:20",
  },
];

// Sales Report Data
export const salesReportData = [
  { name: "Mon", revenue: 45000, orders: 23 },
  { name: "Tue", revenue: 52000, orders: 28 },
  { name: "Wed", revenue: 48000, orders: 25 },
  { name: "Thu", revenue: 61000, orders: 32 },
  { name: "Fri", revenue: 55000, orders: 29 },
  { name: "Sat", revenue: 78000, orders: 41 },
  { name: "Sun", revenue: 65000, orders: 35 },
];

export const categoryWiseSales = [
  { name: "Fashion", value: 35, color: "hsl(var(--primary))" },
  { name: "Electronics", value: 28, color: "hsl(340 82% 52%)" },
  { name: "Home & Living", value: 22, color: "hsl(280 82% 52%)" },
  { name: "Others", value: 15, color: "hsl(200 82% 52%)" },
];

export const packagePerformance = [
  { name: "Starter", subscribers: 156, revenue: 77844 },
  { name: "Growth", subscribers: 234, revenue: 350766 },
  { name: "Pro", subscribers: 89, revenue: 266911 },
  { name: "Enterprise", subscribers: 23, revenue: 229977 },
];

// Helper function
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { user } from "@/lib/api";

const defaultBanners = [
  {
    _id: "1",
    title: "FASHION CARNIVAL",
    subtitle: "STARTS JAN 31",
    offerText: "Savings Worth Crushing On",
    offer: "50-80% OFF",
    cta: "Shop Now",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=600&fit=crop",
    gradient: "from-pink-500/90 to-purple-600/90",
    link: "/category/fashion"
  },
  {
    _id: "2",
    title: "WINTER COLLECTION",
    subtitle: "NEW ARRIVALS",
    offerText: "Savings Worth Crushing On",
    offer: "40-60% OFF",
    cta: "Explore",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop",
    gradient: "from-blue-500/90 to-indigo-600/90",
    link: "/category/fashion"
  },
];

const HeroBanner = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [banners, setBanners] = useState<any[]>(defaultBanners);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await user.getBanners();
        if (res.data && res.data.length > 0) {
          setBanners(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch banners", error);
      }
    };
    fetchBanners();
  }, []);

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const currentBanner = banners[activeIndex] || banners[0];

  return (
    <div className="relative">
      {/* Banner Image */}
      <div className="relative h-[320px] overflow-hidden">
        <img
          src={currentBanner?.image}
          alt={currentBanner?.title || "Banner Image"}
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {/* Overlay Content */}
        <div className={cn(
          "absolute inset-0",
          currentBanner?.gradient !== undefined
            ? (currentBanner.gradient ? `bg-gradient-to-r ${currentBanner.gradient}` : "")
            : "bg-gradient-to-r from-pink-500/90 to-purple-600/90"
        )}>
          <div className="absolute top-4 left-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
              <p className="text-white font-bold text-lg leading-tight">{currentBanner?.title}</p>
              <p className="text-white/90 text-xs">{currentBanner?.subtitle}</p>
            </div>
          </div>

          <div className="absolute bottom-8 left-0 right-0 text-center">
            <p className="text-white/80 text-sm mb-1">{currentBanner?.offerText || "Savings Worth Crushing On"}</p>
            <p className="text-white font-bold text-3xl mb-3">{currentBanner?.offer}</p>
            <Link
              to={currentBanner?.link || "/category/fashion"}
              className="bg-white text-foreground font-semibold px-6 py-2 rounded-full flex items-center gap-2 mx-auto hover:bg-white/90 transition-colors inline-flex"
            >
              {currentBanner?.cta || "Shop Now"}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 py-4 bg-card">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all",
              index === activeIndex
                ? "bg-foreground w-6"
                : "bg-muted-foreground/30"
            )}
            title={`Slide ${index + 1}`}
          />
        ))}
        {/* Extra dots for visual effect like reference */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`extra-${i}`}
            className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20"
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;

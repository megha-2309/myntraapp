import mongoose from 'mongoose';
import Banner from './src/api/models/Banner.js';

const MONGODB_URI = 'mongodb://myntra:MYNTRA123@ac-6vfbmzq-shard-00-00.ik6boik.mongodb.net:27017,ac-6vfbmzq-shard-00-01.ik6boik.mongodb.net:27017,ac-6vfbmzq-shard-00-02.ik6boik.mongodb.net:27017/vibrant_kids?ssl=true&replicaSet=atlas-6vfbmzq-shard-0&authSource=admin&retryWrites=true&w=majority';

async function seedBanners() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB, adding banners...");

        const newBanners = [
            {
                title: "MEGA FASHION DAYS",
                subtitle: "STARTS NOW",
                offerText: "Savings Worth Crushing On",
                offer: "50-80% OFF",
                cta: "Shop Men",
                image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=600&fit=crop",
                gradient: "", // No gradient to test the fix
                link: "/category/fashion",
                isActive: true,
                order: 1
            },
            {
                title: "WINTER COLLECTION",
                subtitle: "NEW ARRIVALS",
                offerText: "Cozy Up This Season",
                offer: "MIN 40% OFF",
                cta: "Explore Winter",
                image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=600&fit=crop",
                gradient: "from-blue-900/80 to-indigo-900/80", // Has gradient
                link: "/category/seasonal",
                isActive: true,
                order: 2
            },
            {
                title: "ELECTRONICS EXTRAVAGANZA",
                subtitle: "GADGET LOVER'S PARADISE",
                offerText: "Upgrade Your Tech",
                offer: "UP TO 60% OFF",
                cta: "Shop Electronics",
                image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=600&fit=crop",
                gradient: "", // No gradient
                link: "/category/electronics",
                isActive: true,
                order: 3
            },
            {
                title: "HOME & DECOR REFRESH",
                subtitle: "TRANSFORM YOUR SPACE",
                offerText: "Beautiful Homes Start Here",
                offer: "FLAT 50% OFF",
                cta: "Shop Home",
                image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&h=600&fit=crop",
                gradient: "from-amber-900/80 to-orange-900/80", // Has gradient
                link: "/category/home",
                isActive: true,
                order: 4
            }
        ];

        for (let data of newBanners) {
            await Banner.create(data);
            console.log(`Added banner: ${data.title}`);
        }

        console.log("Successfully added 4 banners.");
        process.exit(0);
    } catch (error) {
        console.error("Error adding banners:", error);
        process.exit(1);
    }
}

seedBanners();

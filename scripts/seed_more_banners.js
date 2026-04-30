import mongoose from 'mongoose';
import dns from 'dns';
import Banner from './src/api/models/Banner.js';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const MONGODB_URI = 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

async function seedMoreBanners() {
    try {
        console.log("Connecting to", MONGODB_URI);
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB, adding 2 more banners...");

        const newBanners = [
            {
                title: "KIDS CARNIVAL",
                subtitle: "LITTLE JOYS",
                offerText: "Cute Styles For The Little Ones",
                offer: "STARTING RS 199",
                cta: "Shop Kids",
                image: "https://images.unsplash.com/photo-1514090458221-65b5953641b9?w=1200&h=600&fit=crop",
                gradient: "from-pink-600/60 to-orange-500/60",
                link: "/category/kids",
                isActive: true,
                order: 5,
            },
            {
                title: "FOOTWEAR FIESTA",
                subtitle: "STEP IN STYLE",
                offerText: "Walk The Best Walks",
                offer: "MIN 30% OFF",
                cta: "Explore Shoes",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=600&fit=crop",
                gradient: "",
                link: "/category/footwear",
                isActive: true,
                order: 6,
            }
        ];

        for (let data of newBanners) {
            await Banner.create(data);
            console.log(`Added banner: ${data.title}`);
        }

        console.log("Successfully added 2 more banners.");
        process.exit(0);
    } catch (error) {
        console.error("Error adding banners:", error);
        process.exit(1);
    }
}

seedMoreBanners();

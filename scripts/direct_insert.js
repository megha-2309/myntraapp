import mongoose from 'mongoose';
import fs from 'fs';
import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const MONGODB_URI = 'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

const bannerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    offerText: { type: String, default: 'Savings Worth Crushing On' },
    offer: { type: String, required: true },
    cta: { type: String, default: 'Shop Now' },
    image: { type: String, required: true },
    gradient: { type: String, default: 'from-pink-500/90 to-purple-600/90' },
    link: { type: String, default: '/category/fashion' },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
}, { timestamps: true });

const Banner = mongoose.models.Banner || mongoose.model('Banner', bannerSchema);

async function seed() {
    try {
        fs.writeFileSync('insert_log.txt', 'Connecting...\n');
        await mongoose.connect(MONGODB_URI);
        fs.appendFileSync('insert_log.txt', 'Connected.\n');

        const newBanners = [
            {
                title: "MEGA FASHION DAYS",
                subtitle: "STARTS NOW",
                offerText: "Savings Worth Crushing On",
                offer: "50-80% OFF",
                cta: "Shop Men",
                image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=600&fit=crop",
                gradient: "",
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
                gradient: "from-blue-900/80 to-indigo-900/80",
                link: "/category/seasonal",
                isActive: true,
                order: 2
            },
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
            fs.appendFileSync('insert_log.txt', `Inserted ${data.title}\n`);
        }

        fs.appendFileSync('insert_log.txt', 'Done.\n');
        console.log("Seeding complete.");
        process.exit(0);
    } catch (err) {
        fs.appendFileSync('insert_log.txt', `Error: ${err.message}\n`);
        console.error(err);
        process.exit(1);
    }
}

seed();

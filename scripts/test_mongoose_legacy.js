import mongoose from 'mongoose';

const MONGODB_URI = 'mongodb://myntra:MYNTRA123@ac-6vfbmzq-shard-00-00.ik6boik.mongodb.net:27017,ac-6vfbmzq-shard-00-01.ik6boik.mongodb.net:27017,ac-6vfbmzq-shard-00-02.ik6boik.mongodb.net:27017/vibrant_kids?ssl=true&replicaSet=atlas-6vfbmzq-shard-0&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("Legacy connected successfully");
        process.exit(0);
    })
    .catch(err => {
        console.error("Connection failed", err);
        process.exit(1);
    });

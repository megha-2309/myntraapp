import mongoose from 'mongoose';
import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

mongoose.connect('mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids')
    .then(() => {
        console.log("Connected successfully");
        process.exit(0);
    })
    .catch(err => {
        console.error("Connection failed", err);
        process.exit(1);
    });

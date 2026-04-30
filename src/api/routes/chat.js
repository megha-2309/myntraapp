import express from 'express';
import Chat from '../models/Chat.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

const router = express.Router();

// Get conversation between user and seller for a product
router.get('/conversation', async (req, res) => {
    try {
        const { userId, sellerId, productId } = req.query;
        if (!userId || !sellerId || !productId) {
            return res.status(400).json({ error: 'Missing required parameters' });
        }

        const messages = await Chat.find({
            productId,
            $or: [
                { senderId: userId, receiverId: sellerId },
                { senderId: sellerId, receiverId: userId }
            ]
        }).sort({ createdAt: 1 });

        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Send a message
router.post('/message', async (req, res) => {
    try {
        const { senderId, receiverId, productId, message } = req.body;
        if (!senderId || !receiverId || !productId || !message) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newMsg = new Chat({ senderId, receiverId, productId, message });
        await newMsg.save();

        res.status(201).json(newMsg);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user's active chats (as a buyer and seller)
router.get('/user-chats/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;
        const allChats = await Chat.find({
            $or: [{ receiverId: userId }, { senderId: userId }]
        });

        const uniqueConvos = new Map();

        for (let chat of allChats) {
            const otherUserId = chat.senderId.toString() === userId ? chat.receiverId.toString() : chat.senderId.toString();
            const key = `${chat.productId}_${otherUserId}`;

            if (!uniqueConvos.has(key) || uniqueConvos.get(key).createdAt < chat.createdAt) {
                uniqueConvos.set(key, chat);
            }
        }

        const conversations = [];
        for (let [key, lastMsg] of uniqueConvos.entries()) {
            const [prodId, otherId] = key.split('_');
            const product = await Product.findById(prodId).select('name image sellerId brand');
            if (!product) continue;

            let isSellerView = product.sellerId.toString() === userId;
            let otherUser = await User.findById(otherId).select('name role');

            conversations.push({
                product,
                otherUser,
                isSellerView,
                lastMessage: lastMsg.message,
                updatedAt: lastMsg.createdAt,
            });
        }

        res.json(conversations.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get seller's active chats
router.get('/seller-chats/:sellerId', async (req, res) => {
    try {
        const sellerId = req.params.sellerId;
        // Find all chats where receiver is seller or sender is seller
        const allChats = await Chat.find({
            $or: [{ receiverId: sellerId }, { senderId: sellerId }]
        });

        const uniqueConvos = new Map();

        for (let chat of allChats) {
            const otherUserId = chat.senderId.toString() === sellerId ? chat.receiverId.toString() : chat.senderId.toString();
            const key = `${chat.productId}_${otherUserId}`;

            if (!uniqueConvos.has(key) || uniqueConvos.get(key).createdAt < chat.createdAt) {
                uniqueConvos.set(key, chat);
            }
        }

        const conversations = [];
        for (let [key, lastMsg] of uniqueConvos.entries()) {
            const [prodId, userId] = key.split('_');
            const product = await Product.findById(prodId).select('name image');
            const buyer = await User.findById(userId).select('name role');

            if (product && buyer) {
                conversations.push({
                    product,
                    buyer,
                    lastMessage: lastMsg.message,
                    updatedAt: lastMsg.createdAt
                });
            }
        }

        res.json(conversations.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;

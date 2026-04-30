import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dns from 'dns';
import multer from 'multer';

// Force Google DNS to fix ISP/Local DNS blocking SRV lookups (querySrv ECONNREFUSED)
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ---- Basic security / proxy settings ----
app.set('trust proxy', 1);

// ---- Middleware ----
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(cors({
  origin: true, // Allow all origins for local development
  credentials: true
}));

// ---- MongoDB Connection ----
const MONGODB_URI =
  process.env.Mongodb_uri ||
  'mongodb+srv://myntra:MYNTRA123@cluster0.ik6boik.mongodb.net/vibrant_kids';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// ---- Image Upload (Multer) ----
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const isOk = allowed.test(file.mimetype) && allowed.test(path.extname(file.originalname).toLowerCase());
    if (isOk) cb(null, true);
    else cb(new Error('Only image files are allowed!'));
  }
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ url: imageUrl, filename: req.file.filename });
});

// Serve uploads folder
app.use('/uploads', express.static(uploadsDir));

// ---- Routes ----
import adminRoutes from './src/api/routes/admin.js';
import userRoutes from './src/api/routes/user.js';
import authRoutes from './src/api/routes/auth.js';
import chatRoutes from './src/api/routes/chat.js';

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/api/chat', chatRoutes);

// ---- Health ----
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Server is running',
    port: process.env.PORT || 7001,
    timestamp: new Date()
  });
});

// ---- Serve Frontend (dist) ----
const distPath = path.join(__dirname, 'dist');
const publicPath = path.join(__dirname, 'public');

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // SPA fallback
  // SPA fallback for production (safe wildcard)
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });

} else {
  app.use(express.static(publicPath));
  console.log('⚠️ dist folder not found. Run "npm run build" for production.');
}

// ---- Error handler ----
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    error: err.message || 'Internal server error',
    timestamp: new Date()
  });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 7001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});

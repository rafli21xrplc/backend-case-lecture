import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction, Application } from 'express';
import cors from 'cors';
import { responseFormatter } from './middlewares/responseFormatter.js';
import announcementRoutes from './routes/announcement.route.js';
import dummyRoutes from './routes/dummy.route.js';
import databaseRoutes from './routes/database.route.js';

// Import types untuk mengeksekusi global augmentation
import './types/index.js'; 

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json()); 
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});
app.use(responseFormatter); 

app.use('/api/announcements', announcementRoutes);
app.use('/api/dummy', dummyRoutes);
app.use('/api/database', databaseRoutes);

app.use((req: Request, res: Response) => {
    res.error("Endpoint tidak ditemukan", 404);
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Unhandled Error:", err.stack || err.message || err);
    // Kita panggil res.error sesuai augmentasi, atau fallback jika belum ada
    if (res.error) {
        res.error("Terjadi kesalahan internal server", 500);
    } else {
        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan internal server",
            data: null
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server Backend (TypeScript) berjalan di http://localhost:${PORT}`);
});
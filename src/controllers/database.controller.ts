import type { Request, Response } from 'express';
import { connectDB } from '../db/mysql.js';

export const getDatabaseData = async (req: Request, res: Response) => {
    const dbResult = await connectDB();
    
    if (!dbResult.success || !dbResult.connection) {
        return res.error("Gagal terhubung ke database: " + dbResult.error, 500);
    }

    try {
        const [rows] = await dbResult.connection.query('SELECT * FROM integration_data');
        const dbData = rows as any[];
        
        res.success({ source: "Database Module", data: dbData }, "Berhasil mengambil data dari MySQL database");
    } catch (error: any) {
        console.error("Error querying database:", error);
        res.error("Terjadi kesalahan saat mengambil data dari database", 500);
    } finally {
        await dbResult.connection.end();
    }
};

import type { Request, Response } from 'express';
import type { Announcement } from '../types/index.js';

let announcements: Announcement[] = [
    { id: 1, title: "Jadwal UTS Genap 2026", content: "UTS akan dimulai tanggal 15 Mei." },
    { id: 2, title: "Libur Nasional", content: "Tanggal merah untuk peringatan hari besar." }
];

export const getAllAnnouncements = (req: Request, res: Response) => {
    console.log("getAllAnnouncements called");
    res.success(announcements, "Berhasil mengambil data pengumuman");
};

export const createAnnouncement = (req: Request, res: Response) => {
    const { title, content } = req.body;

    const newAnnouncement: Announcement = {
        id: announcements.length + 1,
        title,
        content
    };

    announcements.push(newAnnouncement);
    res.success(newAnnouncement, "Pengumuman berhasil ditambahkan");
};
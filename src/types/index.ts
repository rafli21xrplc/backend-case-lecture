// Harus ada export kosong agar file ini dianggap sebagai modul oleh TypeScript
export {};

// Mendefinisikan tipe data untuk Pengumuman
export interface Announcement {
    id: number;
    title: string;
    content: string;
}

// Augmentasi global ke namespace Express
declare global {
    namespace Express {
        interface Response {
            success(data: any, message?: string): void;
            error(message: string, statusCode?: number): void;
        }
    }
}
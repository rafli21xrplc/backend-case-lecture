import type { Request, Response, NextFunction } from 'express';

export const validateAnnouncement = (req: Request, res: Response, next: NextFunction) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.error("Title dan Content tidak boleh kosong", 400);
    }

    next();
};

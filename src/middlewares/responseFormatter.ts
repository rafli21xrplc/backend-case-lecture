import type { Request, Response, NextFunction } from 'express';

export const responseFormatter = (req: Request, res: Response, next: NextFunction) => {
    res.success = (data: any, message: string = "Success") => {
        res.status(200).json({
            success: true,
            message: message,
            data: data
        });
    };

    res.error = (message: string, statusCode: number = 500) => {
        res.status(statusCode).json({
            success: false,
            message: message,
            data: null
        });
    };

    next();
};
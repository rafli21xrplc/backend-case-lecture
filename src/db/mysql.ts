import mysql from 'mysql2/promise';

export const connectDB = async () => {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'db-sample-case-lecture-express'
        });
        console.log('Successfully connected to MySQL database: db-sample-case-lecture-express');
        return { success: true, connection };
    } catch (error: any) {
        console.error('Error connecting to MySQL database:', error.message);
        return { success: false, error: error.message };
    }
};

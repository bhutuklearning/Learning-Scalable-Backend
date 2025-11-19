import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
    PORT: process.env.PORT || 9000,
    MONGO_URI: process.env.MONGO_URI,
    DB_NAME: process.env.DB_NAME,
    corsUrl: process.env.CORS_URL,
    environment: process.env.NODE_ENV || 'development',
    JWT_SECRET: process.env.JWT_SECRET
}
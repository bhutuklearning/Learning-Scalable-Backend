import mongoose from "mongoose";
import { ENV } from "./env.js";

const connectDB = async () => {
    if (!ENV.MONGO_URI) {
        console.error("MONGO_URI is not set in environment");
        process.exit(1);
    }

    try {
        const conn = await mongoose.connect(
            ENV.MONGO_URI,
            ENV.DB_NAME ? { dbName: ENV.DB_NAME } : undefined
        );
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error(`Error: ${error.message}`);
        } else {
            console.error("Error:", error);
        }
        process.exit(1); // Exit process with failure
    }
};

export default connectDB;
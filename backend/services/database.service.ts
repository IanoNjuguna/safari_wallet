import mongoose from "mongoose";

export const connectToDatabase = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;

        if (!mongoUri) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }

        await mongoose.connect(mongoUri);
        console.log("✅ Connected to MongoDB");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error);
        throw error;
    }
};

export const disconnectFromDatabase = async () => {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
};

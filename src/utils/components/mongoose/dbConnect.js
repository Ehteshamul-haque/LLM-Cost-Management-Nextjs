import mongoose from "mongoose";

async function dbConnect() {
   
    if (mongoose.connection.readyState === 1) {
        // console.log("⚡ Using Existing MongoDB Connection");
        return mongoose.connection;
    }

    // console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

    mongoose.connection.on("connected", () => console.log("✅ MongoDB Connected"));
    mongoose.connection.on("disconnected", () => console.log("❌ MongoDB Disconnected"));
    mongoose.connection.on("error", (err) => console.error("🔥 MongoDB Error:", err));

    return mongoose.connection;
}

export default dbConnect;

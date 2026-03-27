import mongoose from "mongoose";

export const connectDb = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not configured. Create server/.env using server/.env.example.");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};

import mongoose from 'mongoose';

const MONGODB_URI = process.env.DB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

// Reuse connection across hot reloads in dev
let cached = (global as any).__mongoose;

if (!cached) {
  cached = (global as any).__mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: process.env.DB_NAME,
      appName: process.env.DB_APP_NAME,
      w: process.env.DB_W,
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
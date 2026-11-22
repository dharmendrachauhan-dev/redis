import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";

const PORT = process.env.PORT || 3001;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/chai_aur_redis";

const app = express();
const redis = new Redis( process.env.REDIS_URL || "redis://localhost:6379");

redis.on("error", (err) => {
  console.error("Redis error:", err.message);
});


app.get("/redis", async (req, res) => {
  const reply = await redis.ping();
  res.json({message: `Redis replied with: ${reply}`})
});

app.get("/mongo", async (req, res) => {
  const url = MONGO_URI;

  if(mongoose.connection.readyState === 0) {
    await mongoose.connect(url)
  }

  res.json({mongo: "connected", database: mongoose.connection.name})
});


app.listen(PORT, () => {
  console.log("Server is running on port 3001");
});


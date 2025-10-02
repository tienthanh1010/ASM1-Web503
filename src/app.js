import express from "express";
import morgan from "morgan";
import mongoose from "mongoose";

import postRouter from "./routers/post.js"; // 👈 thêm .js

const app = express();

// Dùng morgan để log ở chế độ 'dev'
app.use(morgan("dev"));

// Middleware tích hợp để parse JSON: req.body
app.use(express.json());

// Kết nối MongoDB
mongoose.connect("mongodb://localhost:27017/my_database")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ Could not connect to MongoDB:", err));

// Route gốc
app.get("/", (req, res) => {
  res.send("Hello, chào các bạn 👋");
});

// Sử dụng router cho posts
app.use("/api/posts", postRouter);

// Lắng nghe server
app.listen(3000, () => {
  console.log(`🚀 Server is running at http://localhost:3000`);
});

import Post from "../models/post.js";

// Lấy tất cả bài viết
export async function getPosts(req, res) {
  const posts = await Post.find();
  res.json(posts);
}

// Lấy bài viết theo id
export async function getPostById(req, res) {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
}

// Thêm bài viết mới
export async function addPost(req, res) {
  try {
    const newPost = await Post.create(req.body); // 👈 Mongoose create
    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Cập nhật bài viết
export async function updatePost(req, res) {
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updatedPost) return res.status(404).json({ error: "Post not found" });
  res.json(updatedPost);
}

// Xóa bài viết
export async function deletePost(req, res) {
  const deletedPost = await Post.findByIdAndDelete(req.params.id);
  if (!deletedPost) return res.status(404).json({ error: "Post not found" });
  res.json({ success: true });
}

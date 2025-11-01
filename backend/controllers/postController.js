import Post from "../models/Post.js";
import User from "../models/User.js";
import { uploadToS3, randomFilename } from "../middleware/upload.js";

export async function createPost(req, res) {
  try {
    const { text } = req.body;
    let imageUrl = "";
    if (req.file && process.env.AWS_S3_BUCKET) {
      const filename = randomFilename(req.file.originalname);
      imageUrl = await uploadToS3(req.file.buffer, filename, req.file.mimetype);
    }
    const post = new Post({ author: req.user.id, text, imageUrl });
    await post.save();
    await post.populate("author", "name username avatarUrl");
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function getFeed(req, res) {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("author", "name username avatarUrl")
      .lean();

    // add likeCount and likedByUser
    const userId = req.user?.id;
    const postsWithMeta = posts.map(p => ({
      ...p,
      likeCount: p.likes.length,
      likedByUser: userId ? p.likes.some(id => id.toString() === userId) : false
    }));

    res.json(postsWithMeta);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function toggleLike(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const userId = req.user.id;
    const idx = post.likes.findIndex(id => id.toString() === userId);
    if (idx === -1) post.likes.push(userId);
    else post.likes.splice(idx, 1);
    await post.save();
    res.json({ likeCount: post.likes.length, likedByUser: idx === -1 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function deletePost(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    if (post.author.toString() !== req.user.id) return res.status(403).json({ error: "Forbidden" });
    await post.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

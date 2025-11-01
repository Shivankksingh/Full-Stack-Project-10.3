import express from "express";
import auth from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { createPost, getFeed, toggleLike, deletePost } from "../controllers/postController.js";

const router = express.Router();

router.get("/", auth, getFeed);               // auth optional: site can show feed only for logged users
router.post("/", auth, upload.single("image"), createPost);
router.post("/:id/like", auth, toggleLike);
router.delete("/:id", auth, deletePost);

export default router;

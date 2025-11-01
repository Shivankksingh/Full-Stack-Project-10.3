import express from "express";
import auth from "../middleware/auth.js";
import { addComment, deleteComment } from "../controllers/commentController.js";

const router = express.Router();

router.post("/:postId", auth, addComment);
router.delete("/:id", auth, deleteComment);

export default router;

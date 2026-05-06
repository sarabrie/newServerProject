const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const { verifyToken } = require("../middleware/auth");

// --- פוסטים (Posts) ---
router.get("/", postController.getAllPosts);
router.post("/", verifyToken, postController.createPost);
router.put("/:id", verifyToken, postController.updatePost);
router.delete("/:id", verifyToken, postController.deletePost);

// --- תגובות (Comments) ---
router.get("/:id/comments", postController.getPostComments);
router.post("/:id/comments", verifyToken, postController.addComment);
router.put("/comments/:commentId", verifyToken, postController.updateComment);
router.delete("/comments/:commentId", verifyToken, postController.deleteComment); 

module.exports = router;
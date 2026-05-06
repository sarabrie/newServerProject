const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
console.log("🔥 THIS IS THE ACTIVE router FILE");
// --- פוסטים (Posts) ---
router.get("/", postController.getAllPosts); 
router.post("/", postController.createPost); 
router.put("/:id", postController.updatePost); // יצפה ל-userId ב-Query
router.delete("/:id", postController.deletePost); // יצפה ל-userId ב-Query

// --- תגובות (Comments) ---
router.get("/:id/comments", postController.getPostComments);
router.post("/:id/comments", postController.addComment); 
router.put("/comments/:commentId", postController.updateComment); 
router.delete("/comments/:commentId", postController.deleteComment); 

module.exports = router;
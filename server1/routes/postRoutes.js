const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

// --- פוסטים (Posts) ---
router.get("/", postController.getAllPosts); // קבלת פוסטים (תומך בסינון לפי userId)
router.post("/", postController.createPost); // הוספת פוסט חדש
router.put("/:id", postController.updatePost); // עדכון פוסט (רק אם שייך למשתמש)
router.delete("/:id", postController.deletePost); // מחיקת פוסט

// --- תגובות (Comments) ---
// קבלת כל התגובות של פוסט ספציפי (למשל: /posts/5/comments)
router.get("/:id/comments", postController.getPostComments);
router.post("/:id/comments", postController.addComment); // הוספת תגובה לפוסט
router.put("/comments/:commentId", postController.updateComment); // עדכון תגובה
router.delete("/comments/:commentId", postController.deleteComment); // מחיקת תגובה

module.exports = router;
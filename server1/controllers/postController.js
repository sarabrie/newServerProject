const postService = require("../services/postService");

// --- פוסטים (Posts) ---

const getAllPosts = async (req, res) => {
    try {
        const { userId } = req.query;
        const posts = await postService.getPosts(userId);
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createPost = async (req, res) => {
    try {
        const newPost = await postService.addPost(req.body);
        res.status(201).json(newPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// פונקציה חדשה: עדכון פוסט
const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedPost = await postService.updatePost(id, req.body);
        res.json(updatedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        await postService.removePost(id);
        res.json({ message: "הפוסט נמחק בהצלחה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// --- תגובות (Comments) ---

const getPostComments = async (req, res) => {
    try {
        const { id } = req.params; 
        const comments = await postService.getCommentsByPost(id);
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// פונקציה חדשה: הוספת תגובה
const addComment = async (req, res) => {
    try {
        const { id } = req.params; // ID של הפוסט
        const newComment = await postService.createComment({ ...req.body, postId: id });
        res.status(201).json(newComment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// פונקציה חדשה: עדכון תגובה
const updateComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const updated = await postService.editComment(commentId, req.body);
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// פונקציה חדשה: מחיקת תגובה
const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        await postService.removeComment(commentId);
        res.json({ message: "התגובה נמחקה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// ייצוא של כל הפונקציות - וודאי שכולן מופיעות כאן!
module.exports = { 
    getAllPosts, 
    createPost, 
    updatePost, 
    deletePost, 
    getPostComments, 
    addComment, 
    updateComment, 
    deleteComment 
};
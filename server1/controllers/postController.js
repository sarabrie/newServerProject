const postService = require("../services/postService");
const logger = require("../middleware/logger");

const getAllPosts = async (req, res) => {
    try {
        const { userId, _limit, _page, _sort, _order } = req.query;
        const posts = await postService.getPosts(userId, { _limit, _page, _sort, _order });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createPost = async (req, res) => {
    try {
        const newPost = await postService.addPost(req.body);
        logger.info(`פוסט נוצר על ידי userId=${req.body.userId}`);
        res.status(201).json(newPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.query;
        const updatedPost = await postService.updatePost(id, userId, req.body);
        res.json(updatedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.query;
        const result = await postService.removePost(id, userId);
        if (result.affectedRows === 0) {
            return res.status(403).json({ message: "לא נמצא פוסט למחיקה או שאין לך הרשאה" });
        }
        logger.info(`פוסט id=${id} נמחק על ידי userId=${userId}`);
        res.json({ message: "הפוסט נמחק בהצלחה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getPostComments = async (req, res) => {
    try {
        const { id } = req.params;
        const comments = await postService.getCommentsByPost(id);
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const addComment = async (req, res) => {
    try {
        const { id } = req.params;
        const newComment = await postService.createComment({ ...req.body, postId: id });
        res.status(201).json(newComment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const { userId } = req.query;
        const updated = await postService.editComment(commentId, userId, req.body);
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const result = await postService.removeComment(commentId);
        if (result.affectedRows === 0) {
            return res.status(403).json({ message: "לא ניתן למחוק את התגובה" });
        }
        res.json({ message: "התגובה נמחקה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = { getAllPosts, createPost, updatePost, deletePost, getPostComments, addComment, updateComment, deleteComment };

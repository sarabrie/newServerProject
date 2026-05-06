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

const updatePost = async (req, res) => {
    console.log("🔥 THIS IS THE CONTROLLER FILE");
    try {
        const { id } = req.params;
        const { userId } = req.query; // חילוץ המשתמש המבצע
        const updatedPost = await postService.updatePost(id, userId, req.body);
        res.json(updatedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.query; // חילוץ המשתמש המבצע מה-URL
        
        console.log(`Controller: בקשת מחיקת פוסט ${id} ע"י משתמש ${userId}`);
        
        const result = await postService.removePost(id, userId);
        
        if (result.affectedRows === 0) {
            return res.status(403).json({ message: "לא נמצא פוסט למחיקה או שאין לך הרשאה" });
        }
        
        res.json({ message: "הפוסט נמחק בהצלחה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// --- תגובות (Comments) ---

const getPostComments = async (req, res) => {
    console.log("🔥 THIS IS THE CONTROLLER FILE");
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
    console.log("🔥 THIS IS THE CONTROLLER FILE");
    
    try {
        const { commentId } = req.params;
        //const { userId } = req.query;

        console.log(`Controller: בקשת מחיקת תגובה ${commentId} ע"י משתמש ${userId}`);

        const result = await postService.removeComment(commentId);
        
        if (result.affectedRows === 0) {
            return res.status(403).json({ message: "לא ניתן למחוק את התגובה" });
        }

        res.json({ message: "התגובה נמחקה" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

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
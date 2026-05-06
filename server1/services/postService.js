const postModel = require("../models/postModel");

// --- פוסטים (Posts) ---

const getPosts = async (userId) => {
    if (userId) {
        return await postModel.getByUserId(userId);
    }
    return await postModel.getAll();
};

const addPost = async (postData) => {
    if (!postData.title || !postData.body) {
        throw new Error("פוסט חייב להכיל כותרת ותוכן");
    }
    return await postModel.create(postData);
};

const updatePost = async (id, userId, postData) => {
    console.log("🔥 THIS IS THE ACTIVE service FILE");
    if (!id || !userId) throw new Error("מזהה פוסט או משתמש חסר");
    return await postModel.update(id, userId, postData);
};

const removePost = async (id, userId) => {
    if (!id || !userId) throw new Error("מזהה פוסט או משתמש חסר");
    console.log(`Service: מוחק פוסט ${id} עבור משתמש ${userId}`);
    return await postModel.deleteById(id, userId);
};

// --- תגובות (Comments) ---

const getCommentsByPost = async (postId) => {
    if (!postId) throw new Error("חובה לספק מזהה פוסט");
    return await postModel.getComments(postId);
};

const createComment = async (commentData) => {
    if (!commentData.body || !commentData.postId) {
        throw new Error("תגובה חייבת להכיל תוכן ומזהה פוסט");
    }
    return await postModel.addComment(commentData);
};

const editComment = async (id, userId, commentData) => {
    if (!id || !userId) throw new Error("מזהה תגובה או משתמש חסר");
    return await postModel.updateComment(id, userId, commentData);
};

const removeComment = async (id, userId) => {
    if (!id || !userId) throw new Error("מזהה תגובה או משתמש חסר");
    return await postModel.deleteComment(id, userId);
};

module.exports = { 
    getPosts, 
    addPost, 
    updatePost, 
    removePost, 
    getCommentsByPost, 
    createComment, 
    editComment, 
    removeComment 
};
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

// פונקציה חדשה: עדכון פוסט
const updatePost = async (id, postData) => {
    if (!id) throw new Error("מזהה פוסט חסר");
    return await postModel.update(id, postData);
};

const removePost = async (id) => {
    // מוחק את הפוסט מהדאטה-בייס
    return await postModel.deleteById(id);
};

// --- תגובות (Comments) ---

const getCommentsByPost = async (postId) => {
    if (!postId) throw new Error("חובה לספק מזהה פוסט");
    return await postModel.getComments(postId);
};

// פונקציה חדשה: יצירת תגובה
const createComment = async (commentData) => {
    if (!commentData.body || !commentData.postId) {
        throw new Error("תגובה חייבת להכיל תוכן ומזהה פוסט");
    }
    return await postModel.addComment(commentData);
};

// פונקציה חדשה: עדכון תגובה
const editComment = async (id, commentData) => {
    if (!id) throw new Error("מזהה תגובה חסר");
    return await postModel.updateComment(id, commentData);
};

// פונקציה חדשה: מחיקת תגובה
const removeComment = async (id) => {
    return await postModel.deleteComment(id);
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
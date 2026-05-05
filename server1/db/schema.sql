-- 1. מחיקה ויצירה מחדש כדי להתחיל נקי
DROP DATABASE IF EXISTS SERVERPOJECT;
CREATE DATABASE SERVERPOJECT;
USE SERVERPOJECT;

-- 2. טבלת משתמשים
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255),
    username VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(100),
    website VARCHAR(255),
    street VARCHAR(255),
    suite VARCHAR(255),
    city VARCHAR(255),
    zipcode VARCHAR(100),
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    company_name VARCHAR(255),
    company_catchphrase VARCHAR(255),
    company_bs VARCHAR(255)
);

-- 3. טבלת סיסמאות (מופרדת)
CREATE TABLE passwords (
    user_id VARCHAR(50) PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

--- עדכון טבלת פוסטים
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY, -- שינוי ל-INT וצבירת מספר אוטומטית
    userId VARCHAR(50), -- נשאר VARCHAR כי הוא מקושר לטבלת users
    title VARCHAR(255),
    body TEXT,
    FOREIGN KEY (userId) REFERENCES users(id)
);

-- עדכון טבלת תגובות
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY, -- שינוי ל-INT
    postId INT, -- חייב להיות INT כדי להתאים ל-id של posts
    name VARCHAR(255),
    email VARCHAR(255),
    body TEXT,
    FOREIGN KEY (postId) REFERENCES posts(id) ON DELETE CASCADE
);
-- 6. טבלת אלבומים
CREATE TABLE albums (
    id VARCHAR(50) PRIMARY KEY,
    userId VARCHAR(50),
    title VARCHAR(255),
    FOREIGN KEY (userId) REFERENCES users(id)
);

-- 7. טבלת תמונות
CREATE TABLE photos (
    id VARCHAR(50) PRIMARY KEY,
    albumId VARCHAR(50),
    title VARCHAR(255),
    url VARCHAR(255),
    thumbnailUrl VARCHAR(255),
    FOREIGN KEY (albumId) REFERENCES albums(id)
);

-- 8. טבלת משימות
CREATE TABLE todos (
    id VARCHAR(50) PRIMARY KEY,
    userId VARCHAR(50),
    title VARCHAR(255),
    completed BOOLEAN,
    FOREIGN KEY (userId) REFERENCES users(id)
);
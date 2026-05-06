-- 1. מחיקה ויצירה מחדש כדי להתחיל נקי
DROP DATABASE IF EXISTS SERVERPOJECT;
CREATE DATABASE SERVERPOJECT;
USE SERVERPOJECT;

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

CREATE TABLE passwords (
    user_id VARCHAR(50) PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY, -- שינוי ל-INT וצבירת מספר אוטומטית
    userId VARCHAR(50), -- נשאר VARCHAR כי הוא מקושר לטבלת users
    title VARCHAR(255),
    body TEXT,
    FOREIGN KEY (userId) REFERENCES users(id)
);

CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY, -- שינוי ל-INT
    postId INT, -- חייב להיות INT כדי להתאים ל-id של posts
    name VARCHAR(255),
    email VARCHAR(255),
    body TEXT,
    FOREIGN KEY (postId) REFERENCES posts(id) ON DELETE CASCADE
);




CREATE TABLE todos (
    id VARCHAR(50) PRIMARY KEY,
    userId VARCHAR(50),
    title VARCHAR(255),
    completed BOOLEAN,
    FOREIGN KEY (userId) REFERENCES users(id)
);
ALTER TABLE users ADD COLUMN blocked TINYINT(1) DEFAULT 0;


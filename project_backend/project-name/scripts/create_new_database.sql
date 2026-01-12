-- SQL script to create a new database and all required tables for your NestJS project
-- Update 'new_project_db' to your desired database name

CREATE DATABASE new_project_db;
\c new_project_db;

-- Admin table
CREATE TABLE admin (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255) NOT NULL,
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  linkedIn VARCHAR(255),
  facebook VARCHAR(255),
  twitter VARCHAR(255)
);

-- User table
CREATE TABLE "user" (
  id SERIAL PRIMARY KEY,
  fullName VARCHAR(100) NOT NULL,
  age INTEGER NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user',
  adminId INTEGER REFERENCES admin(id) ON DELETE SET NULL
);

-- AdminProfile table
CREATE TABLE admin_profile (
  id SERIAL PRIMARY KEY,
  address TEXT NOT NULL,
  phone VARCHAR(100) NOT NULL,
  adminId INTEGER UNIQUE REFERENCES admin(id) ON DELETE CASCADE
);

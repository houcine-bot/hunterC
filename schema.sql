CREATE DATABASE IF NOT EXISTS borj_sayd CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE borj_sayd;

CREATE TABLE IF NOT EXISTS participants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  facebook_name VARCHAR(150) NOT NULL,
  facebook_link VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  points INT NOT NULL DEFAULT 0,
  status ENUM('naji','maqsi') NOT NULL DEFAULT 'naji',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  id INT PRIMARY KEY DEFAULT 1,
  current_stage VARCHAR(150) NOT NULL DEFAULT 'المرحلة الأولى'
);

INSERT INTO settings (id, current_stage) VALUES (1, 'المرحلة الأولى')
ON DUPLICATE KEY UPDATE id = id;

INSERT INTO admins (username, password) VALUES ('admin', 'REPLACE_WITH_BCRYPT_HASH')
ON DUPLICATE KEY UPDATE username = username;

-- Import this file in phpMyAdmin if login-register is a new database.
-- Existing tables are left in place; table names are prefixed to avoid collisions.

CREATE DATABASE IF NOT EXISTS `login-register`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `login-register`;

CREATE TABLE IF NOT EXISTS `portal_users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(254) NOT NULL,
  `password_hash` CHAR(128) NOT NULL,
  `password_salt` CHAR(32) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_portal_users_email` (`email`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `portal_sessions` (
  `token_hash` CHAR(64) NOT NULL,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `expires_at` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`token_hash`),
  KEY `idx_portal_sessions_user` (`user_id`),
  KEY `idx_portal_sessions_expiry` (`expires_at`),
  CONSTRAINT `fk_portal_sessions_user`
    FOREIGN KEY (`user_id`) REFERENCES `portal_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `nemis_records` (
  `user_id` BIGINT UNSIGNED NOT NULL,
  `encrypted_payload` MEDIUMTEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  CONSTRAINT `fk_nemis_records_user`
    FOREIGN KEY (`user_id`) REFERENCES `portal_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

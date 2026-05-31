-- AI 电商平台 - 数据库初始化脚本

CREATE DATABASE IF NOT EXISTS aidian_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE aidian_db;

-- 用户表
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(50) NOT NULL UNIQUE,
    `password` VARCHAR(255) NOT NULL,
    `nickname` VARCHAR(50),
    `avatar` VARCHAR(255),
    `email` VARCHAR(100),
    `phone` VARCHAR(20),
    `status` TINYINT DEFAULT 1 COMMENT '1=启用 0=禁用',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 角色表
DROP TABLE IF EXISTS `role`;
CREATE TABLE `role` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(50) NOT NULL,
    `code` VARCHAR(50) NOT NULL UNIQUE,
    `description` VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 用户-角色关联表
DROP TABLE IF EXISTS `user_role`;
CREATE TABLE `user_role` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `user_id` BIGINT NOT NULL,
    `role_id` BIGINT NOT NULL,
    INDEX `idx_user_id` (`user_id`),
    INDEX `idx_role_id` (`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 商品分类表
DROP TABLE IF EXISTS `category`;
CREATE TABLE `category` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(50) NOT NULL,
    `parent_id` BIGINT DEFAULT 0,
    `sort_order` INT DEFAULT 0,
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 商品表
DROP TABLE IF EXISTS `product`;
CREATE TABLE `product` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(200) NOT NULL,
    `category_id` BIGINT,
    `brand` VARCHAR(100),
    `price` DECIMAL(10,2) NOT NULL,
    `stock` INT DEFAULT 0,
    `main_image` VARCHAR(500),
    `images` TEXT,
    `description` TEXT,
    `parameters` TEXT COMMENT '商品参数JSON',
    `status` TINYINT DEFAULT 1 COMMENT '1=上架 0=下架',
    `deleted` TINYINT DEFAULT 0 COMMENT '逻辑删除',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_category` (`category_id`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 订单表
DROP TABLE IF EXISTS `order`;
CREATE TABLE `order` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `order_no` VARCHAR(32) NOT NULL UNIQUE,
    `user_id` BIGINT NOT NULL,
    `total_amount` DECIMAL(10,2) NOT NULL,
    `pay_amount` DECIMAL(10,2),
    `status` TINYINT DEFAULT 0 COMMENT '0=待支付 1=已支付 2=已发货 3=已完成 -1=已取消',
    `receiver_name` VARCHAR(50),
    `receiver_phone` VARCHAR(20),
    `receiver_address` VARCHAR(255),
    `remark` VARCHAR(500),
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_user_id` (`user_id`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 订单明细表
DROP TABLE IF EXISTS `order_item`;
CREATE TABLE `order_item` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `order_id` BIGINT NOT NULL,
    `product_id` BIGINT NOT NULL,
    `product_name` VARCHAR(200),
    `product_image` VARCHAR(500),
    `price` DECIMAL(10,2) NOT NULL,
    `quantity` INT NOT NULL,
    `total_price` DECIMAL(10,2) NOT NULL,
    INDEX `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 初始化角色数据
INSERT INTO `role` (`name`, `code`, `description`) VALUES
('超级管理员', 'ADMIN', '系统最高权限'),
('普通用户', 'USER', '普通用户权限');

-- 初始化管理员账号 (密码 bcrypt 加密：admin123)
INSERT INTO `user` (`username`, `password`, `nickname`, `status`) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', '系统管理员', 1);

INSERT INTO `user_role` (`user_id`, `role_id`) VALUES (1, 1);

-- 初始化商品分类
INSERT INTO `category` (`name`, `parent_id`, `sort_order`) VALUES
('数码电子', 0, 1),
('服装鞋帽', 0, 2),
('家居生活', 0, 3),
('食品饮料', 0, 4);

-- 初始化示例商品
INSERT INTO `product` (`name`, `category_id`, `brand`, `price`, `stock`, `description`, `parameters`, `status`) VALUES
('无线蓝牙耳机 Pro', 1, 'SoundMax', 299.00, 500, '高品质无线蓝牙耳机，支持主动降噪', '{"color":"黑色/白色","battery":"40小时","connectivity":"蓝牙5.3"}', 1),
('夏季运动跑鞋', 2, 'SpeedRun', 459.00, 300, '轻便透气运动跑鞋，适合夏季户外运动', '{"size":"39-45","material":"飞织面料","sole":"橡胶防滑"}', 1),
('智能台灯', 3, 'BrightLife', 189.00, 200, '智能护眼台灯，支持APP控制', '{"power":"12W","colorTemp":"3000K-6500K","features":"无级调光"}', 1),
('机械键盘 K87', 1, 'KeyCraft', 349.00, 150, '87键热插拔机械键盘，游戏办公两用', '{"switch":"红轴","layout":"87键","connection":"有线/蓝牙"}', 1);

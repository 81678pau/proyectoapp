-- Crear base de datos
CREATE DATABASE IF NOT EXISTS paugonzzr;
USE paugonzzr;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
  userId INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','employee','cliente') NOT NULL DEFAULT 'cliente',
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_users_email (email)
);

-- Tabla de categorías
CREATE TABLE IF NOT EXISTS categories (
  categoryId INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT NULL,
  imageUrl VARCHAR(255) NULL,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_categories_name (name)
);

-- Tabla de productos
CREATE TABLE IF NOT EXISTS products (
  productId INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  stock INT NOT NULL DEFAULT 0,
  size VARCHAR(30) NULL,
  color VARCHAR(60) NULL,
  imageUrl VARCHAR(255) NULL,
  categoryId INT NULL,
  createdByUserId INT NULL,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_products_category (categoryId),
  INDEX idx_products_name (name),
  CONSTRAINT fk_products_category FOREIGN KEY (categoryId)
    REFERENCES categories(categoryId)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  CONSTRAINT fk_products_user FOREIGN KEY (createdByUserId)
    REFERENCES users(userId)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

-- Tabla de órdenes
CREATE TABLE IF NOT EXISTS orders (
  orderId INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,  -- quién hizo la orden
  orderDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status ENUM('pending','paid','shipped','cancelled') NOT NULL DEFAULT 'pending',
  total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  CONSTRAINT fk_orders_user FOREIGN KEY (userId)
    REFERENCES users(userId)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- Tabla de ítems de cada orden
CREATE TABLE IF NOT EXISTS order_items (
  orderItemId INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL,
  productId INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  price DECIMAL(10,2) NOT NULL,   -- precio al momento de la compra
  CONSTRAINT fk_order_items_order FOREIGN KEY (orderId)
    REFERENCES orders(orderId)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (productId)
    REFERENCES products(productId)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- ============================================
-- BASE DE DATOS: App de Gestión Personal
-- Compatible con MySQL 5.7+ / 8.0+
-- ============================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. USERS (Laravel la genera, referencia)
-- CREATE TABLE users (
--     id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(255) NOT NULL,
--     email VARCHAR(255) NOT NULL UNIQUE,
--     password VARCHAR(255) NOT NULL,
--     remember_token VARCHAR(100),
--     created_at TIMESTAMP NULL,
--     updated_at TIMESTAMP NULL
-- );

-- 2. CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(255) NOT NULL,
    type ENUM('income', 'expense', 'task', 'wishlist') NOT NULL,
    color VARCHAR(7) NOT NULL DEFAULT '#6366f1',
    icon VARCHAR(50) NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. TRANSACTIONS (gastos e ingresos)
CREATE TABLE IF NOT EXISTS transactions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    category_id BIGINT UNSIGNED NULL,
    type ENUM('income', 'expense') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    description VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    notes TEXT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 4. RECURRING PAYMENTS (pagos recurrentes: luz, agua, préstamos, etc.)
CREATE TABLE IF NOT EXISTS recurring_payments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    category_id BIGINT UNSIGNED NULL,
    name VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NULL,
    frequency ENUM('daily', 'weekly', 'monthly', 'yearly', 'custom') NOT NULL,
    day_of_month TINYINT UNSIGNED NULL COMMENT '1-31, usado para frecuencia mensual',
    next_due_date DATE NOT NULL,
    reminder_days_before TINYINT UNSIGNED NOT NULL DEFAULT 3,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    notes TEXT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 5. TASKS (tareas con estados)
CREATE TABLE IF NOT EXISTS tasks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    created_by BIGINT UNSIGNED NOT NULL,
    category_id BIGINT UNSIGNED NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NULL,
    status ENUM('pending', 'in_progress', 'done', 'cancelled') NOT NULL DEFAULT 'pending',
    priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
    due_date DATE NULL,
    reminder_at DATETIME NULL,
    completed_at DATETIME NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 6. TASK_USER (colaboradores de tareas compartidas)
CREATE TABLE IF NOT EXISTS task_user (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    role ENUM('owner', 'collaborator') NOT NULL DEFAULT 'collaborator',
    notified TINYINT(1) NOT NULL DEFAULT 0,
    accepted_at DATETIME NULL COMMENT 'NULL = invitación pendiente',
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    UNIQUE KEY unique_task_user (task_id, user_id),
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 7. WISHLIST_ITEMS (lista de deseos / cosas por comprar)
CREATE TABLE IF NOT EXISTS wishlist_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    category_id BIGINT UNSIGNED NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT NULL,
    estimated_price DECIMAL(10, 2) NULL,
    priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
    url VARCHAR(255) NULL,
    image_url VARCHAR(255) NULL,
    status ENUM('pending', 'purchased') NOT NULL DEFAULT 'pending',
    purchased_at DATETIME NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 8. NOTIFICATIONS (generada por Laravel, referencia)
-- Laravel la crea automáticamente con: php artisan notifications:table
-- CREATE TABLE notifications (
--     id CHAR(36) PRIMARY KEY,
--     type VARCHAR(255) NOT NULL,
--     notifiable_type VARCHAR(255) NOT NULL,
--     notifiable_id BIGINT UNSIGNED NOT NULL,
--     data TEXT NOT NULL,
--     read_at TIMESTAMP NULL,
--     created_at TIMESTAMP NULL,
--     updated_at TIMESTAMP NULL,
--     INDEX notifications_notifiable_type_notifiable_id_idx (notifiable_type, notifiable_id)
-- );

SET FOREIGN_KEY_CHECKS = 1;

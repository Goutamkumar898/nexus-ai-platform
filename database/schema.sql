-- ============================================================
--  NEXUS AI Platform — Complete MySQL Schema
--  Run this script in MySQL to initialize all databases
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- 1. AUTH DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_auth CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_auth;

CREATE TABLE IF NOT EXISTS users (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100)  NOT NULL,
    email         VARCHAR(150)  NOT NULL UNIQUE,
    password_hash VARCHAR(255)  NOT NULL,
    role          ENUM('ADMIN','DOCTOR','STUDENT','CUSTOMER','ANALYST','USER') NOT NULL DEFAULT 'USER',
    is_active     BOOLEAN       NOT NULL DEFAULT TRUE,
    last_login    TIMESTAMP     NULL,
    created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Seed admin user (password: nexus1234)
INSERT IGNORE INTO users (name, email, password_hash, role)
VALUES ('Admin User', 'admin@nexus.ai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN');

-- ────────────────────────────────────────────────────────────
-- 2. MEDICAL DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_medical CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_medical;

CREATE TABLE IF NOT EXISTS diagnoses (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id           BIGINT,
    symptoms          JSON,
    predicted_disease VARCHAR(200),
    confidence_score  DECIMAL(5,2),
    risk_level        ENUM('LOW','MEDIUM','HIGH') NOT NULL DEFAULT 'LOW',
    recommended_drugs TEXT,
    doctor_advice     TEXT,
    patient_age       INT,
    patient_gender    VARCHAR(10),
    image_path        VARCHAR(500),
    created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_risk (risk_level),
    INDEX idx_disease (predicted_disease)
);

CREATE TABLE IF NOT EXISTS drug_interactions (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    drug_a      VARCHAR(200) NOT NULL,
    drug_b      VARCHAR(200) NOT NULL,
    severity    ENUM('MILD','MODERATE','SEVERE') NOT NULL,
    description TEXT,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ────────────────────────────────────────────────────────────
-- 3. DOCUMENT DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_document CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_document;

CREATE TABLE IF NOT EXISTS documents (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id        BIGINT,
    file_name      VARCHAR(300),
    file_path      VARCHAR(500),
    doc_type       ENUM('INVOICE','CONTRACT','RESUME','REPORT','LEGAL','OTHER') NOT NULL DEFAULT 'OTHER',
    extracted_text LONGTEXT,
    entities       JSON,
    summary        TEXT,
    fraud_score    DECIMAL(5,2) DEFAULT 0,
    word_count     INT,
    confidence     DECIMAL(5,2),
    processed      BOOLEAN DEFAULT FALSE,
    created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_type (doc_type),
    INDEX idx_fraud (fraud_score)
);

-- ────────────────────────────────────────────────────────────
-- 4. E-COMMERCE DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_ecommerce;

CREATE TABLE IF NOT EXISTS products (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    name             VARCHAR(200)   NOT NULL,
    category         VARCHAR(100),
    description      TEXT,
    base_price       DECIMAL(10,2)  NOT NULL,
    dynamic_price    DECIMAL(10,2),
    stock            INT            DEFAULT 0,
    embedding_vector JSON,
    image_path       VARCHAR(500),
    ai_score         DECIMAL(5,2)   DEFAULT 0,
    created_at       TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_price (dynamic_price)
);

CREATE TABLE IF NOT EXISTS recommendations (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT         NOT NULL,
    product_id  BIGINT         NOT NULL,
    score       DECIMAL(5,4),
    algorithm   ENUM('COLLABORATIVE','CONTENT','HYBRID') NOT NULL DEFAULT 'HYBRID',
    created_at  TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS churn_predictions (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id           BIGINT   NOT NULL,
    days_inactive     INT,
    risk_score        DECIMAL(5,2),
    risk_level        ENUM('LOW','MEDIUM','HIGH') DEFAULT 'LOW',
    lifetime_value    DECIMAL(12,2),
    predicted_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_risk (risk_level)
);

-- Seed products
INSERT IGNORE INTO products (name, category, base_price, dynamic_price, stock, ai_score) VALUES
('Wireless Earbuds Pro', 'Electronics', 89.99, 94.99, 142, 94),
('Smart Watch Ultra',    'Electronics', 249.99, 239.99, 58, 87),
('USB-C Hub 7-in-1',     'Accessories', 49.99, 54.99, 321, 76),
('Mechanical Keyboard',  'Computing',   129.99, 119.99, 87, 91),
('Laptop Stand',         'Accessories', 39.99, 44.99, 203, 68);

-- ────────────────────────────────────────────────────────────
-- 5. INTERVIEW DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_interview CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_interview;

CREATE TABLE IF NOT EXISTS interview_sessions (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id             BIGINT,
    job_title           VARCHAR(200),
    transcript          LONGTEXT,
    sentiment_scores    JSON,
    filler_word_count   INT    DEFAULT 0,
    filler_words        JSON,
    overall_score       DECIMAL(5,2),
    communication_score DECIMAL(5,2),
    confidence_score    DECIMAL(5,2),
    clarity_score       DECIMAL(5,2),
    started_at          TIMESTAMP,
    ended_at            TIMESTAMP,
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS interview_answers (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id   BIGINT       NOT NULL,
    question     TEXT,
    answer       LONGTEXT,
    score        DECIMAL(5,2),
    sentiment    VARCHAR(50),
    feedback     TEXT,
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES interview_sessions(id)
);

-- ────────────────────────────────────────────────────────────
-- 6. BI / ANALYTICS DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_bi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_bi;

CREATE TABLE IF NOT EXISTS metrics (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    metric_name  VARCHAR(100) NOT NULL,
    value        DECIMAL(18,4),
    tags         JSON,
    recorded_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_metric_name (metric_name),
    INDEX idx_recorded_at (recorded_at)
);

CREATE TABLE IF NOT EXISTS nl_queries (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id           BIGINT,
    natural_language  TEXT,
    generated_sql     TEXT,
    result_json       LONGTEXT,
    exec_time_ms      INT,
    row_count         INT,
    created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id)
);

CREATE TABLE IF NOT EXISTS forecasts (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    metric_name   VARCHAR(100),
    forecast_date DATE,
    forecast_val  DECIMAL(18,4),
    lower_bound   DECIMAL(18,4),
    upper_bound   DECIMAL(18,4),
    model_used    VARCHAR(50),
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Seed metrics
INSERT INTO metrics (metric_name, value, recorded_at) VALUES
('revenue', 42000,  DATE_SUB(NOW(), INTERVAL 6 MONTH)),
('revenue', 48000,  DATE_SUB(NOW(), INTERVAL 5 MONTH)),
('revenue', 51000,  DATE_SUB(NOW(), INTERVAL 4 MONTH)),
('revenue', 56000,  DATE_SUB(NOW(), INTERVAL 3 MONTH)),
('revenue', 61000,  DATE_SUB(NOW(), INTERVAL 2 MONTH)),
('revenue', 68000,  DATE_SUB(NOW(), INTERVAL 1 MONTH)),
('active_users', 1200, DATE_SUB(NOW(), INTERVAL 3 MONTH)),
('active_users', 1450, DATE_SUB(NOW(), INTERVAL 2 MONTH)),
('active_users', 1800, DATE_SUB(NOW(), INTERVAL 1 MONTH));

-- ────────────────────────────────────────────────────────────
-- 7. SECURITY DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_security CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_security;

CREATE TABLE IF NOT EXISTS security_events (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id      BIGINT,
    event_type   ENUM('LOGIN','API_CALL','FILE_ACCESS','ANOMALY','BRUTE_FORCE','SQL_INJECTION','PORT_SCAN') NOT NULL,
    ip_address   VARCHAR(50),
    threat_score DECIMAL(5,2) DEFAULT 0,
    is_anomaly   BOOLEAN      DEFAULT FALSE,
    description  VARCHAR(500),
    logged_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_ip (ip_address),
    INDEX idx_anomaly (is_anomaly),
    INDEX idx_logged (logged_at)
);

-- ────────────────────────────────────────────────────────────
-- 8. LMS DATABASE
-- ────────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS nexus_lms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexus_lms;

CREATE TABLE IF NOT EXISTS courses (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(200) NOT NULL,
    description     TEXT,
    topic_graph     JSON,
    total_topics    INT          DEFAULT 0,
    difficulty      ENUM('BEGINNER','INTERMEDIATE','ADVANCED') NOT NULL DEFAULT 'BEGINNER',
    instructor      VARCHAR(100),
    is_active       BOOLEAN      DEFAULT TRUE,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_progress (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id         BIGINT       NOT NULL,
    course_id       BIGINT       NOT NULL,
    knowledge_gaps  JSON,
    risk_score      DECIMAL(5,2) DEFAULT 0,
    completion_pct  INT          DEFAULT 0,
    quiz_score      DECIMAL(5,2),
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id),
    INDEX idx_user (user_id),
    INDEX idx_risk (risk_score)
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT    NOT NULL,
    course_id   BIGINT,
    topic       VARCHAR(100),
    score       DECIMAL(5,2),
    max_score   DECIMAL(5,2),
    answers     JSON,
    attempted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Seed courses
INSERT IGNORE INTO courses (title, description, difficulty, instructor, total_topics, is_active) VALUES
('Machine Learning Fundamentals', 'Core ML concepts: regression, classification, clustering', 'BEGINNER', 'Dr. Ananya Rao', 12, TRUE),
('Deep Learning with DL4J', 'Neural networks, CNNs and RNNs using Java DL4J', 'ADVANCED', 'Prof. Vikram Singh', 22, TRUE),
('Data Structures & Algorithms', 'Essential DSA for software engineering interviews', 'INTERMEDIATE', 'Priya Sharma', 18, TRUE),
('Cloud Architecture on AWS', 'Design scalable cloud systems on AWS', 'INTERMEDIATE', 'Rahul Nair', 10, TRUE),
('Cybersecurity Fundamentals', 'Ethical hacking, threat analysis, IDS systems', 'BEGINNER', 'Dr. Kavita Patel', 14, TRUE);

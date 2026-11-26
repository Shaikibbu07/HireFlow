INSERT INTO users (full_name, email, password, role, is_active, created_at, updated_at)
SELECT 'Admin User', 'admin@hireflow.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', true, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@hireflow.com');

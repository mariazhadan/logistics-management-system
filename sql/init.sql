CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user'
);



CREATE TABLE shipments (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    origin VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (email, password_hash, role) 
VALUES ('admin@xpo-logistics.com', 'hash_admin', 'admin');

INSERT INTO shipments (title, origin, destination, status, created_by, created_at) 
VALUES ('Electronics delivery', 'Gdynia', 'Warsaw', 'in_transit', 1, NOW()),
('Clothes delivery', 'Warsaw', 'Gdynia', 'in_transit', 1, '2026-01-20 22:07:46'),
('Furniture delivery', 'Gdynia', 'Warsaw', 'in_transit', 1, '2026-01-25 12:30:00');
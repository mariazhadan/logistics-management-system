CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    CONSTRAINT check_roles CHECK (role IN ('admin', 'moderator'))
);

CREATE TABLE warehouses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    capacity INTEGER NOT NULL
);

CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    plate VARCHAR(20) UNIQUE NOT NULL,
    type VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'active'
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
VALUES ('admin@xpo-logistics.com', 'hash_admin', 'admin'),
('mod@xpo-logistics.com', 'hash_mod', 'moderator');

INSERT INTO warehouses (name, city, capacity) 
VALUES ('GdyniaLena ', 'Gdynia', 3000),
('Supreme shipment', 'Warsaw', 5000);

INSERT INTO vehicles (plate, type, status) 
VALUES ('SZ28054', 'MAN TGX 26 460', 'available');

INSERT INTO shipments (title, origin, destination, status, created_by, created_at) 
VALUES ('Electronics delivery', 'Gdynia', 'Warsaw', 'in_transit', 1, NOW()),
('Clothes delivery', 'Warsaw', 'Gdynia', 'in_transit', 1, '2026-01-20 22:07:46'),
('Furniture delivery', 'Gdynia', 'Warsaw', 'in_transit', 1, '2026-01-25 12:30:00');
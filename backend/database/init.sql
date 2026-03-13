-- database/init.sql

-- Tabela de Categorias
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

-- Tabela de Produtos (Livros e E-books)
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    format VARCHAR(50) CHECK (format IN ('FÍSICO', 'E-BOOK', 'KIT')),
    category_id INT REFERENCES categories(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Usuários (Clientes e Admins)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'CLIENT' CHECK (role IN ('ADMIN', 'EDITOR', 'CLIENT')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Pedidos (Orders)
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, PAID, SHIPPED, DELIVERED
    payment_method VARCHAR(50), -- PIX, CREDIT_CARD
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserindo dados iniciais (Seed) para você testar
INSERT INTO categories (name, description) VALUES 
('Inteligência Artificial', 'Livros sobre Machine Learning, Redes Neurais e LLMs'),
('Cibersegurança', 'Materiais focados em proteção de redes e criptografia');

INSERT INTO products (title, description, price, stock, format, category_id) VALUES 
('Guia Definitivo de Arquitetura de Software', 'Aprenda a criar sistemas escaláveis.', 120.50, 50, 'FÍSICO', 1),
('Fundamentos de Blockchain', 'Entenda o funcionamento da web descentralizada.', 45.00, NULL, 'E-BOOK', 2);
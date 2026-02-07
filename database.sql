-- Database: editor_portfolio_db
CREATE DATABASE IF NOT EXISTS editor_portfolio_db;
USE editor_portfolio_db;

-- Table: users (Admin Access)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: portfolio_items
CREATE TABLE IF NOT EXISTS portfolio_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    video_url VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(255),
    client_name VARCHAR(255),
    role VARCHAR(255),
    is_featured BOOLEAN DEFAULT 0,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: services
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(50), -- Lucide icon name
    sort_order INT DEFAULT 0
);

-- Table: messages
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Dummy Data for Portfolio
INSERT INTO portfolio_items (title, description, category, video_url, thumbnail_url, client_name, role, is_featured, sort_order) VALUES
('Nike - Run Wild', 'High energy commercial for Nike new running shoes.', 'Commercial', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop', 'Nike', 'Editor & Colorist', 1, 1),
('Travel Vlog - Japan', 'Cinematic travel diary through Tokyo and Kyoto.', 'YouTube', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop', 'Self', 'Director & Editor', 1, 2),
('Fashion Week 2025', 'Highlights from Paris Fashion Week.', 'Event', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1537832816519-689ad163238b?q=80&w=1000&auto=format&fit=crop', 'Vogue', 'Editor', 0, 3),
('Tech Review - Camera', 'In-depth review of the latest cinema camera.', 'YouTube', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop', 'TechDaily', 'Editor', 1, 4),
('Music Video - Echoes', 'Abstract visual journey for the new single.', 'Music Video', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1000&auto=format&fit=crop', 'Indie Band', 'VFX Artist', 0, 5);

-- Dummy Data for Services
INSERT INTO services (title, description, icon, sort_order) VALUES
('Video Editing', 'High-end post-production for commercials, documentaries, and social content.', 'scissors', 1),
('Color Grading', 'Cinematic color correction to give your footage a premium look.', 'palette', 2),
('Motion Graphics', 'Custom animations and titles to elevate your story.', 'zap', 3),
('Sound Design', 'Immersive audio mixing and sound effects to bring visuals to life.', 'speaker', 4);

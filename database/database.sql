-- Create Database
CREATE DATABASE IF NOT EXISTS event_management;
USE event_management;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    student_id VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    contact VARCHAR(15) NOT NULL,
    password VARCHAR(255) NOT NULL,
    is_admin TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Events Table
CREATE TABLE IF NOT EXISTS events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    date DATE NOT NULL,
    venue VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Registrations Table
CREATE TABLE IF NOT EXISTS registrations (
    reg_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (user_id, event_id)
);

-- Insert Sample Admin User
-- Password: admin123
INSERT INTO users (name, student_id, email, contact, password, is_admin) 
VALUES ('Admin User', 'ADMIN001', 'admin@example.com', '1234567890', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 1);

-- Insert Sample Events
INSERT INTO events (title, date, venue, description) VALUES
('Web Development Workshop', '2025-11-15', 'Computer Lab A', 'Learn modern web development techniques including HTML5, CSS3, and JavaScript frameworks.'),
('Hackathon 2025', '2025-11-20', 'Main Auditorium', 'A 24-hour coding marathon where teams compete to build innovative solutions.'),
('Database Management Seminar', '2025-11-25', 'Lecture Hall 3', 'Understanding relational databases, SQL, and database optimization techniques.'),
('Career Fair', '2025-12-01', 'University Grounds', 'Meet with top companies and explore career opportunities in IT sector.'),
('AI and Machine Learning Talk', '2025-12-05', 'Conference Room B', 'Expert speakers discuss the latest trends in artificial intelligence and ML.');

-- Insert Sample Regular User
-- Password: user123
INSERT INTO users (name, student_id, email, contact, password, is_admin) 
VALUES ('John Doe', 'STU001', 'john@example.com', '9876543210', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 0);

-- Sample Registration
INSERT INTO registrations (user_id, event_id) VALUES (2, 1);

-- Indexes for better performance
CREATE INDEX idx_event_date ON events(date);
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_registration_user ON registrations(user_id);
CREATE INDEX idx_registration_event ON registrations(event_id);
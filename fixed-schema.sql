-- Rising Basketball Academy Complete Database Schema
-- PostgreSQL Script for Render Database: rising_academy_db

-- First, ensure we're in the correct database
\c rising_academy_db;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'coach', 'player')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create coaches table
CREATE TABLE IF NOT EXISTS coaches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(255) NOT NULL,
    bio TEXT,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create players table
CREATE TABLE IF NOT EXISTS players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 5 AND age <= 25),
    position VARCHAR(100) NOT NULL CHECK (position IN ('Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center', 'All-Around')),
    skill_level VARCHAR(50) NOT NULL CHECK (skill_level IN ('Beginner', 'Intermediate', 'Advanced', 'Elite')),
    phone VARCHAR(20),
    join_date DATE DEFAULT CURRENT_DATE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create training_sessions table
CREATE TABLE IF NOT EXISTS training_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    coach_id UUID NOT NULL REFERENCES coaches(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create session_players table for registration and attendance
CREATE TABLE IF NOT EXISTS session_players (
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    player_id UUID REFERENCES players(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'registered' CHECK (status IN ('registered', 'present', 'absent', 'excused')),
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    marked_at TIMESTAMP WITH TIME ZONE,
    PRIMARY KEY (session_id, player_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_coaches_user_id ON coaches(user_id);
CREATE INDEX IF NOT EXISTS idx_coaches_name ON coaches(name);
CREATE INDEX IF NOT EXISTS idx_players_user_id ON players(user_id);
CREATE INDEX IF NOT EXISTS idx_players_full_name ON players(full_name);
CREATE INDEX IF NOT EXISTS idx_players_skill_level ON players(skill_level);
CREATE INDEX IF NOT EXISTS idx_training_sessions_coach_id ON training_sessions(coach_id);
CREATE INDEX IF NOT EXISTS idx_training_sessions_start_time ON training_sessions(start_time);
CREATE INDEX IF NOT EXISTS idx_session_players_session_id ON session_players(session_id);
CREATE INDEX IF NOT EXISTS idx_session_players_player_id ON session_players(player_id);
CREATE INDEX IF NOT EXISTS idx_session_players_status ON session_players(status);

-- Create trigger function for updating updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers to all tables
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_coaches_updated_at ON coaches;
CREATE TRIGGER update_coaches_updated_at BEFORE UPDATE ON coaches FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_players_updated_at ON players;
CREATE TRIGGER update_players_updated_at BEFORE UPDATE ON players FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_training_sessions_updated_at ON training_sessions;
CREATE TRIGGER update_training_sessions_updated_at BEFORE UPDATE ON training_sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO coaches (name, specialty, bio) VALUES
('Coach Jean-Pierre Mugisha', 'Point Guard Development', 'Former national team player with 15+ years coaching experience in youth development'),
('Coach Sarah Uwimana', 'Shooting & Fundamentals', 'NCAA Division 1 coach specializing in shooting mechanics and player conditioning'),
('Coach Eric Niyonzima', 'Defense & Team Strategy', 'Expert in defensive systems and tactical game planning');

INSERT INTO training_sessions (session_name, location, start_time, coach_id) VALUES
('Kigali Youth Camp', 'Petit Stade, Kigali', '2026-04-15 09:00:00+00', (SELECT id FROM coaches WHERE name = 'Coach Jean-Pierre Mugisha')),
('Advanced Skills Workshop', 'Amahoro Stadium Training Center', '2026-04-20 14:00:00+00', (SELECT id FROM coaches WHERE name = 'Coach Sarah Uwimana')),
('Defense Masterclass', 'Kigali Basketball Arena', '2026-04-25 16:00:00+00', (SELECT id FROM coaches WHERE name = 'Coach Eric Niyonzima'));

-- Insert admin user (password: admin123)
INSERT INTO users (email, password_hash, role) VALUES
('admin@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQ', 'admin');

-- Sample players with user accounts
INSERT INTO users (email, password_hash, role) VALUES
('james@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQ', 'player'),
('grace@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQ', 'player'),
('eric@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQ', 'player');

-- Sample players
INSERT INTO players (full_name, age, position, skill_level, phone, user_id) VALUES
('James Mutabazi', 16, 'Point Guard', 'Intermediate', '+250788123456', (SELECT id FROM users WHERE email = 'james@player.rw')),
('Grace Uwase', 15, 'Shooting Guard', 'Advanced', '+250787234567', (SELECT id FROM users WHERE email = 'grace@player.rw')),
('Eric Ntaganda', 17, 'Power Forward', 'Intermediate', '+250789345678', (SELECT id FROM users WHERE email = 'eric@player.rw'));

-- Sample coaches with user accounts
INSERT INTO users (email, password_hash, role) VALUES
('coachjp@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQ', 'coach'),
('coachsarah@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQ', 'coach'),
('coacheric@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQ', 'coach');

-- Update coaches with user IDs
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coachjp@risingbasketball.rw') WHERE name = 'Coach Jean-Pierre Mugisha';
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coachsarah@risingbasketball.rw') WHERE name = 'Coach Sarah Uwimana';
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coacheric@risingbasketball.rw') WHERE name = 'Coach Eric Niyonzima';

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Tables and sample data created successfully in rising_academy_db!';
    RAISE NOTICE 'Database is ready for Rising Basketball Academy!';
END $$;

-- Rising Basketball Academy Database Schema
-- PostgreSQL Script for pgAdmin

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create coaches table
CREATE TABLE coaches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(255) NOT NULL,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create training_sessions table
CREATE TABLE training_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    coach_id UUID NOT NULL REFERENCES coaches(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create players table
CREATE TABLE players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 5 AND age <= 25),
    position VARCHAR(100) NOT NULL CHECK (position IN ('Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center', 'All-Around')),
    skill_level VARCHAR(50) NOT NULL CHECK (skill_level IN ('Beginner', 'Intermediate', 'Advanced', 'Elite')),
    phone VARCHAR(20),
    join_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create junction table for player training session attendance
CREATE TABLE player_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    session_id UUID NOT NULL REFERENCES training_sessions(id) ON DELETE CASCADE,
    attendance_status VARCHAR(20) DEFAULT 'registered' CHECK (attendance_status IN ('registered', 'attended', 'absent', 'cancelled')),
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(player_id, session_id)
);

-- Create indexes for better performance
CREATE INDEX idx_players_full_name ON players(full_name);
CREATE INDEX idx_players_skill_level ON players(skill_level);
CREATE INDEX idx_training_sessions_start_time ON training_sessions(start_time);
CREATE INDEX idx_training_sessions_coach_id ON training_sessions(coach_id);
CREATE INDEX idx_player_sessions_player_id ON player_sessions(player_id);
CREATE INDEX idx_player_sessions_session_id ON player_sessions(session_id);

-- Create trigger for updating updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply the trigger to all tables
CREATE TRIGGER update_coaches_updated_at BEFORE UPDATE ON coaches FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_training_sessions_updated_at BEFORE UPDATE ON training_sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_players_updated_at BEFORE UPDATE ON players FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO coaches (name, specialty, bio) VALUES
('Coach Jean-Pierre Mugisha', 'Point Guard Development', 'Former national team player with 15+ years coaching experience in youth development'),
('Coach Sarah Uwimana', 'Shooting & Fundamentals', 'NCAA Division 1 coach specializing in shooting mechanics and player conditioning'),
('Coach Eric Niyonzima', 'Defense & Team Strategy', 'Expert in defensive systems and tactical game planning');

INSERT INTO training_sessions (session_name, location, start_time, coach_id) VALUES
('Kigali Youth Camp', 'Petit Stade, Kigali', '2026-04-15 09:00:00+00', (SELECT id FROM coaches WHERE name = 'Coach Jean-Pierre Mugisha')),
('Advanced Skills Workshop', 'Amahoro Stadium Training Center', '2026-04-20 14:00:00+00', (SELECT id FROM coaches WHERE name = 'Coach Sarah Uwimana')),
('Defense Masterclass', 'Kigali Basketball Arena', '2026-04-25 16:00:00+00', (SELECT id FROM coaches WHERE name = 'Coach Eric Niyonzima'));

-- Create users table for authentication
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'coach', 'player')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add user_id foreign key to existing tables
ALTER TABLE coaches ADD COLUMN user_id UUID REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE players ADD COLUMN user_id UUID REFERENCES users(id) ON DELETE SET NULL;

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_coaches_user_id ON coaches(user_id);
CREATE INDEX idx_players_user_id ON players(user_id);

-- Update trigger for users table
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert admin user (password: admin123)
INSERT INTO users (email, password_hash, role) VALUES
('admin@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'admin');

-- Sample players with user accounts
INSERT INTO users (email, password_hash, role) VALUES
('james@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'player'),
('grace@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'player'),
('eric@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'player');

-- Sample players
INSERT INTO players (full_name, age, position, skill_level, phone, user_id) VALUES
('James Mutabazi', 16, 'Point Guard', 'Intermediate', '+250788123456', (SELECT id FROM users WHERE email = 'james@player.rw')),
('Grace Uwase', 15, 'Shooting Guard', 'Advanced', '+250787234567', (SELECT id FROM users WHERE email = 'grace@player.rw')),
('Eric Ntaganda', 17, 'Power Forward', 'Intermediate', '+250789345678', (SELECT id FROM users WHERE email = 'eric@player.rw'));

-- Sample coaches with user accounts
INSERT INTO users (email, password_hash, role) VALUES
('coachjp@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'coach'),
('coachsarah@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'coach'),
('coacheric@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'coach');

-- Update coaches with user IDs
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coachjp@risingbasketball.rw') WHERE name = 'Coach Jean-Pierre Mugisha';
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coachsarah@risingbasketball.rw') WHERE name = 'Coach Sarah Uwimana';
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coacheric@risingbasketball.rw') WHERE name = 'Coach Eric Niyonzima';

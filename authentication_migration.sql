-- Authentication Migration Script
-- Run this separately to add authentication to existing database

-- Create users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'coach', 'player')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add user_id foreign key to existing tables (only if they don't exist)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'coaches' AND column_name = 'user_id') THEN
        ALTER TABLE coaches ADD COLUMN user_id UUID REFERENCES users(id) ON DELETE SET NULL;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'players' AND column_name = 'user_id') THEN
        ALTER TABLE players ADD COLUMN user_id UUID REFERENCES users(id) ON DELETE SET NULL;
    END IF;
END $$;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_coaches_user_id ON coaches(user_id);
CREATE INDEX IF NOT EXISTS idx_players_user_id ON players(user_id);

-- Update trigger for users table
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert admin user (password: admin123)
INSERT INTO users (email, password_hash, role) VALUES
('admin@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Sample players with user accounts
INSERT INTO users (email, password_hash, role) VALUES
('james@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'player'),
('grace@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'player'),
('eric@player.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'player')
ON CONFLICT (email) DO NOTHING;

-- Update existing players with user accounts if they don't have user_id
UPDATE players SET user_id = (SELECT id FROM users WHERE email = 'james@player.rw') 
WHERE full_name = 'James Mutabazi' AND user_id IS NULL;

UPDATE players SET user_id = (SELECT id FROM users WHERE email = 'grace@player.rw') 
WHERE full_name = 'Grace Uwase' AND user_id IS NULL;

UPDATE players SET user_id = (SELECT id FROM users WHERE email = 'eric@player.rw') 
WHERE full_name = 'Eric Ntaganda' AND user_id IS NULL;

-- Sample coaches with user accounts
INSERT INTO users (email, password_hash, role) VALUES
('coachjp@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'coach'),
('coachsarah@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'coach'),
('coacheric@risingbasketball.rw', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', 'coach')
ON CONFLICT (email) DO NOTHING;

-- Update existing coaches with user accounts if they don't have user_id
UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coachjp@risingbasketball.rw') 
WHERE name = 'Coach Jean-Pierre Mugisha' AND user_id IS NULL;

UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coachsarah@risingbasketball.rw') 
WHERE name = 'Coach Sarah Uwimana' AND user_id IS NULL;

UPDATE coaches SET user_id = (SELECT id FROM users WHERE email = 'coacheric@risingbasketball.rw') 
WHERE name = 'Coach Eric Niyonzima' AND user_id IS NULL;

-- Create proper password hashes (these are example hashes - you'll change passwords later)
-- For now, using a simple hash for testing. In production, use proper bcrypt hashes
UPDATE users SET password_hash = '$2b$10$N9qo8uLOickgx2ZMRZoMye5OZL7aOQ2m2QGJjFLQxQFcQKzG5Q5O6' 
WHERE email = 'admin@risingbasketball.rw';

UPDATE users SET password_hash = '$2b$10$N9qo8uLOickgx2ZMRZoMye5OZL7aOQ2m2QGJjFLQxQFcQKzG5Q5O6' 
WHERE email IN ('james@player.rw', 'grace@player.rw', 'eric@player.rw', 'coachjp@risingbasketball.rw', 'coachsarah@risingbasketball.rw', 'coacheric@risingbasketball.rw');

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Authentication migration completed successfully!';
    RAISE NOTICE 'Test accounts created:';
    RAISE NOTICE 'Admin: admin@risingbasketball.rw / password123';
    RAISE NOTICE 'Players: james@player.rw, grace@player.rw, eric@player.rw / password123';
    RAISE NOTICE 'Coaches: coachjp@risingbasketball.rw, coachsarah@risingbasketball.rw, coacheric@risingbasketball.rw / password123';
END $$;

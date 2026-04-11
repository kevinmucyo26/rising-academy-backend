-- Create a fresh admin user with proper password hash

-- Delete old admin user if exists
DELETE FROM users WHERE email = 'admin@risingbasketball.rw';

-- Insert new admin user with proper password hash
INSERT INTO users (email, password_hash, role) VALUES (
  'admin@risingbasketball.rw',
  '$2b$10$wTp04kScki3o86sJeuH5E.dytrrF73O53KGsnaG7IihVJr40/FlQi',
  'admin'
);

-- Verify creation
SELECT email, role, 'admin_created' as status FROM users WHERE email = 'admin@risingbasketball.rw';

DO $$
BEGIN
    RAISE NOTICE 'New admin user created successfully!';
    RAISE NOTICE 'Login: admin@risingbasketball.rw / admin123';
END $$;

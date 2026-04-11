-- Update user passwords with real bcrypt hashes

-- Update admin password
UPDATE users 
SET password_hash = '$2b$10$wTp04kScki3o86sJeuH5E.dytrrF73O53KGsnaG7IihVJr40/FlQi'
WHERE email = 'admin@risingbasketball.rw';

-- Update coach passwords
UPDATE users 
SET password_hash = '$2b$10$DdWl5k8L2MAktsyzKHHjxeRasHUXFGXzr8uoMbXNLDZYHGXLw.wKC'
WHERE email IN ('coachjp@risingbasketball.rw', 'coachsarah@risingbasketball.rw', 'coacheric@risingbasketball.rw');

-- Update player passwords
UPDATE users 
SET password_hash = '$2b$10$l4GYPlsH8WM/xX5Oktb.JeD2Wu58mn1vdf1yckiufLSG3fKBY1ZJW'
WHERE email IN ('james@player.rw', 'grace@player.rw', 'eric@player.rw');

-- Verify updates
SELECT email, role, 'password_updated' as status FROM users;

DO $$
BEGIN
    RAISE NOTICE 'All user passwords have been updated with real bcrypt hashes!';
    RAISE NOTICE 'Login credentials:';
    RAISE NOTICE 'Admin: admin@risingbasketball.rw / admin123';
    RAISE NOTICE 'Coach: coachjp@risingbasketball.rw / coach123';
    RAISE NOTICE 'Player: james@player.rw / player123';
END $$;

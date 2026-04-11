-- Fix existing player profiles
-- This script creates player profiles for users with 'player' role who don't have corresponding player records

-- First, let's see what players exist
SELECT u.id, u.email, u.role, u.created_at, p.id as player_id
FROM users u
LEFT JOIN players p ON u.id = p.user_id
WHERE u.role = 'player' AND p.id IS NULL;

-- Create missing player profiles
INSERT INTO players (user_id, full_name, age, position, skill_level, phone, created_at, updated_at)
SELECT 
    u.id,
    COALESCE(SPLIT_PART(u.email, '@', 1), 'Player') as full_name,
    18 as age,
    'Forward' as position,
    'Beginner' as skill_level,
    '' as phone,
    u.created_at,
    CURRENT_TIMESTAMP
FROM users u
WHERE u.role = 'player' 
AND NOT EXISTS (
    SELECT 1 FROM players p WHERE p.user_id = u.id
);

-- Verify the fix
SELECT u.id, u.email, u.role, p.id as player_id, p.full_name, p.position, p.skill_level
FROM users u
JOIN players p ON u.id = p.user_id
WHERE u.role = 'player';

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Player profiles created successfully!';
    RAISE NOTICE 'All users with player role now have corresponding player records.';
END $$;

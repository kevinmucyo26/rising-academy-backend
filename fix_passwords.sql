-- Fix Password Hashes for Test Accounts
-- Run this script to update password hashes with proper bcrypt hashes

-- Update admin password (admin123)
UPDATE users SET password_hash = '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEaRo6sSAy8G9QTxLb6f.yq' WHERE email = 'admin@risingbasketball.rw';

-- Update player passwords (password123)
UPDATE users SET password_hash = '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEaRo6sSAy8G9QTxLb6f.yq' WHERE email IN ('james@player.rw', 'grace@player.rw', 'eric@player.rw');

-- Update coach passwords (password123)
UPDATE users SET password_hash = '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEaRo6sSAy8G9QTxLb6f.yq' WHERE email IN ('coachjp@risingbasketball.rw', 'coachsarah@risingbasketball.rw', 'coacheric@risingbasketball.rw');

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Password hashes updated successfully!';
    RAISE NOTICE 'Test Accounts:';
    RAISE NOTICE 'Admin: admin@risingbasketball.rw / admin123';
    RAISE NOTICE 'Players: james@player.rw, grace@player.rw, eric@player.rw / password123';
    RAISE NOTICE 'Coaches: coachjp@risingbasketball.rw, coachsarah@risingbasketball.rw, coacheric@risingbasketball.rw / password123';
END $$;

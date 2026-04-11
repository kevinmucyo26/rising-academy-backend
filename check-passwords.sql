-- Check current password hashes in database

SELECT email, role, 
       CASE 
         WHEN password_hash LIKE '$2b$10$wTp04kScki3o86sJeuH5E.dytrrF73O53KGsnaG7IihVJr40/FlQi' THEN 'Admin password OK'
         WHEN password_hash LIKE '$2b$10$DdWl5k8L2MAktsyzKHHjxeRasHUXFGXzr8uoMbXNLDZYHGXLw.wKC' THEN 'Coach password OK'
         WHEN password_hash LIKE '$2b$10$l4GYPlsH8WM/xX5Oktb.JeD2Wu58mn1vdf1yckiufLSG3fKBY1ZJW' THEN 'Player password OK'
         WHEN password_hash LIKE '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ' THEN 'OLD placeholder hash - NOT updated'
         ELSE 'Unknown hash'
       END as password_status
FROM users 
ORDER BY role, email;

-- Show actual hashes for debugging
SELECT email, role, LEFT(password_hash, 20) || '...' as hash_preview 
FROM users 
ORDER BY role, email;

const bcrypt = require('bcryptjs');

// Generate proper password hashes for test accounts
const generatePasswordHash = async (password) => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Generate hashes for test accounts
const generateTestHashes = async () => {
  const adminHash = await generatePasswordHash('admin123');
  const playerHash = await generatePasswordHash('password123');
  const coachHash = await generatePasswordHash('password123');
  
  console.log('Admin Hash (admin123):', adminHash);
  console.log('User Hash (password123):', playerHash);
  console.log('Coach Hash (password123):', coachHash);
  
  return {
    admin: adminHash,
    user: playerHash,
    coach: coachHash
  };
};

// Update the database with proper hashes
const updateDatabaseHashes = async () => {
  const { Pool } = require('pg');
  require('dotenv').config();
  
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
  });
  
  const hashes = await generateTestHashes();
  
  try {
    // Update admin password
    await pool.query(
      'UPDATE users SET password_hash = $1 WHERE email = $2',
      [hashes.admin, 'admin@risingbasketball.rw']
    );
    
    // Update player passwords
    await pool.query(
      'UPDATE users SET password_hash = $1 WHERE email IN ($2, $3, $4)',
      [hashes.user, 'james@player.rw', 'grace@player.rw', 'eric@player.rw']
    );
    
    // Update coach passwords
    await pool.query(
      'UPDATE users SET password_hash = $1 WHERE email IN ($2, $3, $4)',
      [hashes.coach, 'coachjp@risingbasketball.rw', 'coachsarah@risingbasketball.rw', 'coacheric@risingbasketball.rw']
    );
    
    console.log('✅ Password hashes updated successfully!');
    console.log('Test Accounts:');
    console.log('Admin: admin@risingbasketball.rw / admin123');
    console.log('Players: james@player.rw, grace@player.rw, eric@player.rw / password123');
    console.log('Coaches: coachjp@risingbasketball.rw, coachsarah@risingbasketball.rw, coacheric@risingbasketball.rw / password123');
    
  } catch (error) {
    console.error('Error updating hashes:', error);
  } finally {
    await pool.end();
  }
};

// Run the update
updateDatabaseHashes();

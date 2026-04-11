const bcrypt = require('bcryptjs');

async function createPasswordHashes() {
  const passwords = {
    'admin123': '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ',
    'coach123': '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ',
    'player123': '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ'
  };

  console.log('Creating real password hashes...');
  
  for (const [password, oldHash] of Object.entries(passwords)) {
    const realHash = await bcrypt.hash(password, 10);
    console.log(`${password}: ${realHash}`);
  }
}

createPasswordHashes();

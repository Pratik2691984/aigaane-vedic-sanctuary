const fs = require('fs');

// Read your mantras
const mantras = JSON.parse(fs.readFileSync('complete_1000_mantras.json', 'utf8'));

// Create mixed set: 10% verified (first 100), 90% pending (remaining 900)
const mixedMantras = mantras.map((m, index) => ({
  ...m,
  status: index < 100 ? 'verified' : 'pending'  // First 100 = verified, rest = pending
}));

// Save as new file
fs.writeFileSync('mantras_90pending_10verified.json', JSON.stringify(mixedMantras, null, 2));

console.log(`✅ Created mixed dataset!`);
console.log(`   Verified: ${mixedMantras.filter(m => m.status === 'verified').length}`);
console.log(`   Pending: ${mixedMantras.filter(m => m.status === 'pending').length}`);
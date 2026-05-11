const fs = require('fs');

// Read your mantras file
const mantras = JSON.parse(fs.readFileSync('complete_1000_mantras.json', 'utf8'));

// Mark all as verified
const verified = mantras.map(m => ({ ...m, status: 'verified' }));

// Save back
fs.writeFileSync('complete_1000_verified.json', JSON.stringify(verified, null, 2));

console.log(`✅ Marked ${verified.length} mantras as verified!`);
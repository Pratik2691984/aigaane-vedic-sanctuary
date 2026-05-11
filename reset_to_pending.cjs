const fs = require('fs');

// Read your current mantras file
const mantras = JSON.parse(fs.readFileSync('complete_1000_mantras.json', 'utf8'));

// Reset all to pending
const resetMantras = mantras.map(m => ({ ...m, status: 'pending' }));

// Save back
fs.writeFileSync('complete_1000_mantras.json', JSON.stringify(resetMantras, null, 2));

console.log(`✅ Reset ${resetMantras.length} mantras to "pending" status!`);
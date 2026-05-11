const fs = require('fs');

// Read your mantras file
const mantras = JSON.parse(fs.readFileSync('complete_1000_mantras.json', 'utf8'));

console.log(`📖 Loaded ${mantras.length} mantras`);

// Randomly select 10% (100 mantras) to verify
const verifiedCount = Math.floor(mantras.length * 0.1);
const verifiedIndices = new Set();

while (verifiedIndices.size < verifiedCount) {
  verifiedIndices.add(Math.floor(Math.random() * mantras.length));
}

// Apply statuses
const randomMantras = mantras.map((m, index) => ({
  ...m,
  status: verifiedIndices.has(index) ? 'verified' : 'pending'
}));

// Save to new file
fs.writeFileSync('mantras_random_verified.json', JSON.stringify(randomMantras, null, 2));

// Show statistics
const verified = randomMantras.filter(m => m.status === 'verified').length;
const pending = randomMantras.filter(m => m.status === 'pending').length;

console.log(`\n✅ Created random dataset!`);
console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
console.log(`   📊 Total mantras: ${randomMantras.length}`);
console.log(`   ✅ Verified: ${verified} (10%)`);
console.log(`   ⏳ Pending: ${pending} (90%)`);
console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
console.log(`📁 Saved to: mantras_random_verified.json`);

// Show first 5 verified mantras as sample
const sampleVerified = randomMantras.filter(m => m.status === 'verified').slice(0, 5);
if (sampleVerified.length > 0) {
  console.log(`\n📋 Sample verified mantras (IDs):`);
  sampleVerified.forEach(m => console.log(`   ID ${m.id}: ${m.text.substring(0, 30)}... - ${m.rasa}`));
}
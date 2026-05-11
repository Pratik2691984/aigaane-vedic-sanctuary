const fs = require('fs');

// Generate mantras automatically
function generateMantras(count, startId, baseName, rasa) {
  const mantras = [];
  for (let i = 0; i < count; i++) {
    mantras.push({
      id: startId + i,
      text: `ॐ ${baseName}${i + 1} नमः`,
      rasa: rasa,
      timestamp: new Date().toISOString(),
      status: "pending"
    });
  }
  return mantras;
}

// Create different batches with different Rasas
console.log("Generating mantras...");

const batch1 = generateMantras(300, 228, "विष्णु", "Śānta");
const batch2 = generateMantras(200, 528, "शिव", "Śānta");
const batch3 = generateMantras(200, 728, "दुर्गा", "Raudra");
const batch4 = generateMantras(200, 928, "गणेश", "Vīra");
const batch5 = generateMantras(100, 1128, "लक्ष्मी", "Karuna");

// Combine all batches
const allMantras = [...batch1, ...batch2, ...batch3, ...batch4, ...batch5];

// Save to file
fs.writeFileSync('all_mantras_1000.json', JSON.stringify(allMantras, null, 2));

console.log(`✅ Generated ${allMantras.length} mantras!`);
console.log(`📁 Saved to: all_mantras_1000.json`);
console.log(`\n📊 Breakdown:`);
console.log(`   IDs 228-527: 300 Vishnu mantras (Śānta)`);
console.log(`   IDs 528-727: 200 Shiva mantras (Śānta)`);
console.log(`   IDs 728-927: 200 Durga mantras (Raudra)`);
console.log(`   IDs 928-1127: 200 Ganesha mantras (Vīra)`);
console.log(`   IDs 1128-1227: 100 Lakshmi mantras (Karuna)`);
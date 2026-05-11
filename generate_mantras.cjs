const fs = require('fs');

// Sample Vishnu names (you can add more)
const vishnuNames = [
  "Vishnu", "Vasudeva", "Krishna", "Govinda", "Narayana", "Madhava",
  "Keshava", "Padmanabha", "Damodara", "Janardana", "Hari", "Mukunda",
  "Achyuta", "Ananta", "Purushottama", "Adhokshaja", "Upendra", "Vamana",
  "Trivikrama", "Narasimha", "Varaha", "Matsya", "Kurma", "Vishvamurti",
  "Sridhara", "Hrishikesha", "Lakshmipati", "Jagannatha", "Bhaktavatsala"
];

function generateMantras(names, startId, rasa) {
  return names.map((name, index) => ({
    id: startId + index,
    text: `ॐ ${name}ाय नमः`,
    rasa: rasa,
    timestamp: new Date().toISOString(),
    status: "pending"
  }));
}

// Generate mantras starting from ID 228
const newMantras = generateMantras(vishnuNames, 228, "Śānta");

// Save to file
fs.writeFileSync('batch_new_mantras.json', JSON.stringify(newMantras, null, 2));

console.log(`✅ Generated ${newMantras.length} mantras!`);
console.log(`📁 Saved to: batch_new_mantras.json`);
console.log(`\n📋 First 3 mantras:`);
console.log(newMantras.slice(0, 3));
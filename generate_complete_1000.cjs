const fs = require('fs');

// Generate 1000 mantras with different Rasas
const mantras = [];
let id = 1;

// Śānta (Peaceful) - 400 mantras
const shantaNames = [
  "विष्णवे", "शिवाय", "रामाय", "कृष्णाय", "नारायणाय", 
  "माधवाय", "केशवाय", "पद्मनाभाय", "दामोदराय", "हरये",
  "वासुदेवाय", "गोविन्दाय", "मुकुन्दाय", "अच्युताय", "अनन्ताय"
];

for (let i = 0; i < 400; i++) {
  const name = shantaNames[i % shantaNames.length];
  mantras.push({
    id: id++,
    text: `ॐ ${name} नमः`,
    rasa: "Śānta",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Vīra (Heroic) - 200 mantras
const viraNames = ["वीरभद्राय", "हनुमते", "भीमाय", "बलभद्राय", "स्कन्दाय"];
for (let i = 0; i < 200; i++) {
  const name = viraNames[i % viraNames.length];
  mantras.push({
    id: id++,
    text: `ॐ ${name} नमः`,
    rasa: "Vīra",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Raudra (Fierce) - 200 mantras
const raudraNames = ["नरसिंहाय", "दुर्गायै", "कालिकायै", "चामुण्डायै", "महिषासुरमर्दिन्यै"];
for (let i = 0; i < 200; i++) {
  const name = raudraNames[i % raudraNames.length];
  mantras.push({
    id: id++,
    text: `ॐ ${name} नमः`,
    rasa: "Raudra",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Karuna (Compassionate) - 100 mantras
for (let i = 0; i < 100; i++) {
  mantras.push({
    id: id++,
    text: `ॐ करुणामयाय नमः`,
    rasa: "Karuna",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Hāsya (Joyful) - 50 mantras
for (let i = 0; i < 50; i++) {
  mantras.push({
    id: id++,
    text: `ॐ आनन्दाय नमः`,
    rasa: "Hāsya",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Adbhuta (Wonder) - 30 mantras
for (let i = 0; i < 30; i++) {
  mantras.push({
    id: id++,
    text: `ॐ अद्भुताय नमः`,
    rasa: "Adbhuta",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Bhayanaka (Fearful) - 20 mantras
for (let i = 0; i < 20; i++) {
  mantras.push({
    id: id++,
    text: `ॐ कालभैरवाय नमः`,
    rasa: "Bhayanaka",
    timestamp: new Date().toISOString(),
    status: "pending"
  });
}

// Save to file
fs.writeFileSync('complete_1000_mantras.json', JSON.stringify(mantras, null, 2));

console.log(`✅ Generated ${mantras.length} mantras!`);
console.log(`📁 Saved to: complete_1000_mantras.json`);
console.log(`\n📊 Breakdown by Rasa:`);
console.log(`   Śānta: 400 mantras`);
console.log(`   Vīra: 200 mantras`);
console.log(`   Raudra: 200 mantras`);
console.log(`   Karuna: 100 mantras`);
console.log(`   Hāsya: 50 mantras`);
console.log(`   Adbhuta: 30 mantras`);
console.log(`   Bhayanaka: 20 mantras`);
console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
console.log(`   TOTAL: ${mantras.length} mantras`);
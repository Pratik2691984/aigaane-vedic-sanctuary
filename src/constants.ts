import type { ClinicalProtocol } from './types';

export const RASAS = {
  ŚĀNTA: { name: 'Śānta', meaning: 'Peace', color: '#87CEEB', emoji: '🕊️', frequency: '432Hz' },
  VĪRA: { name: 'Vīra', meaning: 'Courage', color: '#FF6347', emoji: '⚔️', frequency: '480Hz' },
  KARUNA: { name: 'Karuna', meaning: 'Compassion', color: '#98FB98', emoji: '💚', frequency: '444Hz' },
  ADBHUTA: { name: 'Adbhuta', meaning: 'Wonder', color: '#FFD700', emoji: '✨', frequency: '456Hz' },
  HĀSYA: { name: 'Hāsya', meaning: 'Joy', color: '#FFB6C1', emoji: '😊', frequency: '528Hz' },
  RAUDRA: { name: 'Raudra', meaning: 'Fierce', color: '#FF4500', emoji: '🔥', frequency: '492Hz' },
  BIBHATSA: { name: 'Bibhatsa', meaning: 'Aversion', color: '#8B4513', emoji: '😖', frequency: '384Hz' },
  BHAYANAKA: { name: 'Bhayanaka', meaning: 'Fear', color: '#4A0082', emoji: '😨', frequency: '396Hz' }
} as const;

export const CLINICAL_PROTOCOLS: ClinicalProtocol[] = [
  {
    name: 'SHAANTA',
    condition: 'Anxiety, Stress, Insomnia',
    recommendedRasas: ['Śānta', 'Karuna'],
    contraindications: ['Raudra', 'Bhayanaka']
  },
  {
    name: 'BIBHATSA',
    condition: 'Addiction, Attachment Issues',
    recommendedRasas: ['Bibhatsa', 'Śānta'],
    contraindications: ['Hāsya', 'Raudra']
  },
  {
    name: 'VIRA',
    condition: 'Depression, Low Energy, PTSD',
    recommendedRasas: ['Vīra', 'Raudra'],
    contraindications: ['Bhayanaka', 'Bibhatsa']
  },
  {
    name: 'ADBHUTA',
    condition: 'Spiritual Blockage, Lack of Purpose',
    recommendedRasas: ['Adbhuta', 'Śānta'],
    contraindications: ['Bibhatsa']
  }
];

export const PRASTARA = {
  TOTAL_PERMUTATIONS: 512,
  FORMULA: 'I-S+D',
  MAX_SEQUENCE_LENGTH: 9,
  DEFAULT_TALA: 'Chautala'
};

export const SHRUTIS = [
  { name: 'Shadja', ratio: '1/1', cents: 0, frequency: '261.63Hz' },
  { name: 'Kshobhini', ratio: '256/243', cents: 90, frequency: '275.84Hz' },
  { name: 'Tivra', ratio: '16/15', cents: 112, frequency: '279.07Hz' },
  { name: 'Kumudvati', ratio: '10/9', cents: 182, frequency: '290.70Hz' },
  { name: 'Manda', ratio: '9/8', cents: 204, frequency: '294.33Hz' },
  { name: 'Chandovati', ratio: '32/27', cents: 294, frequency: '310.08Hz' },
  { name: 'Dayavati', ratio: '6/5', cents: 316, frequency: '313.96Hz' },
  { name: 'Ranjanee', ratio: '5/4', cents: 386, frequency: '327.04Hz' },
  { name: 'Raktika', ratio: '81/64', cents: 408, frequency: '330.97Hz' },
  { name: 'Sandipani', ratio: '4/3', cents: 498, frequency: '348.84Hz' },
  { name: 'Alapini', ratio: '27/20', cents: 520, frequency: '353.20Hz' },
  { name: 'Madanti', ratio: '45/32', cents: 590, frequency: '367.92Hz' },
  { name: 'Rohini', ratio: '729/512', cents: 612, frequency: '372.29Hz' },
  { name: 'Ramya', ratio: '3/2', cents: 702, frequency: '392.45Hz' },
  { name: 'Ugra', ratio: '128/81', cents: 792, frequency: '413.63Hz' },
  { name: 'Kshiti', ratio: '8/5', cents: 814, frequency: '418.61Hz' },
  { name: 'Rakta', ratio: '5/3', cents: 884, frequency: '436.05Hz' },
  { name: 'Sandipani', ratio: '16/9', cents: 996, frequency: '465.12Hz' },
  { name: 'Krodha', ratio: '9/5', cents: 1018, frequency: '470.93Hz' },
  { name: 'Chandrakanti', ratio: '15/8', cents: 1088, frequency: '490.56Hz' },
  { name: 'Divyatma', ratio: '243/128', cents: 1110, frequency: '496.72Hz' },
  { name: 'Ananta', ratio: '2/1', cents: 1200, frequency: '523.26Hz' }
];

export const RHYTHM_COLORS = {
  STRONG_BEAT: '#FF9933',
  WEAK_BEAT: '#CCCCCC',
  NEUTRAL: '#4B0082'
};
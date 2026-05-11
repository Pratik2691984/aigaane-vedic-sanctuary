// Mantra Data Types
export interface Mantra {
  id: number;
  text: string;
  rasa: RasaType;
  timestamp: string;
  status: 'pending' | 'verified';
}

// The 8 Rasas (Emotional Essences)
export type RasaType = 
  | 'Śānta'      // Peace
  | 'Vīra'       // Courage
  | 'Karuna'     // Compassion
  | 'Adbhuta'    // Wonder
  | 'Hāsya'      // Joy
  | 'Raudra'     // Fierce
  | 'Bibhatsa'   // Aversion
  | 'Bhayanaka'; // Fear

// Audio Visualization Types
export interface RhythmData {
  beats: number[];
  intensity: number;
  tempo: number;  // BPM
}

export interface AudioVisualizerProps {
  isPlaying: boolean;
  frequencyData: Uint8Array;
  onBeatDetected?: (beat: number) => void;
}

// Transit/Prastāra Types
export interface PrastaraIndex {
  totalPermutations: number;  // 512
  currentIndex: number;
  formula: string;  // I-S+D
}

// Clinical Protocol Types
export interface ClinicalProtocol {
  name: string;
  condition: string;
  recommendedRasas: RasaType[];
  contraindications: RasaType[];
}
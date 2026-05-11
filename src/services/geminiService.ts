// src/services/geminiService.ts
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export interface RasaSuggestion {
  rasa: string;
  confidence: number;
  explanation: string;
  alternativeRasas: Array<{ rasa: string; confidence: number }>;
}

export async function suggestRasa(mantraText: string): Promise<RasaSuggestion | null> {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('Please add your Gemini API key to .env file');
    return suggestRasaLocal(mantraText);
  }

  const prompt = `Analyze this Vedic mantra and classify its emotional essence (Rasa):

Mantra: "${mantraText}"

Choose ONE primary Rasa from these 8 options:
1. Śānta (Peace, calm, tranquility)
2. Vīra (Courage, heroism, strength)
3. Karuna (Compassion, mercy, kindness)
4. Adbhuta (Wonder, surprise, amazement)
5. Hāsya (Joy, laughter, happiness)
6. Raudra (Fierce, anger, destruction)
7. Bibhatsa (Aversion, disgust, revulsion)
8. Bhayanaka (Fear, terror, anxiety)

Return ONLY valid JSON in this exact format (no markdown, no extra text):
{
  "primaryRasa": "Śānta",
  "confidence": 0.95,
  "explanation": "Brief 1-sentence explanation",
  "alternatives": [
    {"rasa": "Karuna", "confidence": 0.70},
    {"rasa": "Adbhuta", "confidence": 0.50}
  ]
}`;

  try {
    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.2,
          topK: 1,
          topP: 0.8,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const responseText = data.candidates[0]?.content?.parts[0]?.text || '';
    
    const cleanJson = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    const result = JSON.parse(cleanJson);
    
    return {
      rasa: result.primaryRasa,
      confidence: result.confidence,
      explanation: result.explanation,
      alternativeRasas: result.alternatives || []
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    return suggestRasaLocal(mantraText);
  }
}

// Local fallback - works without API key
export function suggestRasaLocal(mantraText: string): RasaSuggestion | null {
  const text = mantraText.toLowerCase();
  
  if (text.includes('शान्ति') || text.includes('शान्त') || text.includes('peace') || text.includes('shanti')) {
    return { rasa: 'Śānta', confidence: 0.85, explanation: 'Contains peace-related terms', alternativeRasas: [] };
  }
  if (text.includes('वीर') || text.includes('हनुम') || text.includes('courage') || text.includes('vira')) {
    return { rasa: 'Vīra', confidence: 0.85, explanation: 'Contains heroic terms', alternativeRasas: [] };
  }
  if (text.includes('करुण') || text.includes('दया') || text.includes('compassion') || text.includes('karuna')) {
    return { rasa: 'Karuna', confidence: 0.85, explanation: 'Contains compassion terms', alternativeRasas: [] };
  }
  if (text.includes('अद्भुत') || text.includes('wonder') || text.includes('adbhuta')) {
    return { rasa: 'Adbhuta', confidence: 0.85, explanation: 'Contains wonder terms', alternativeRasas: [] };
  }
  if (text.includes('हास्य') || text.includes('joy') || text.includes('hasya')) {
    return { rasa: 'Hāsya', confidence: 0.85, explanation: 'Contains joy terms', alternativeRasas: [] };
  }
  if (text.includes('रौद्र') || text.includes('दुर्गा') || text.includes('काली') || text.includes('raudra')) {
    return { rasa: 'Raudra', confidence: 0.85, explanation: 'Contains fierce terms', alternativeRasas: [] };
  }
  if (text.includes('भय') || text.includes('fear') || text.includes('bhayanaka')) {
    return { rasa: 'Bhayanaka', confidence: 0.85, explanation: 'Contains fear terms', alternativeRasas: [] };
  }
  
  return null;
}
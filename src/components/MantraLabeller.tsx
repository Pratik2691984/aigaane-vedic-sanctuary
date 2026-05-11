import { useState, useEffect } from 'react';
import { Save, Download, Upload, Trash2, CheckCircle, Sparkles } from 'lucide-react';
import { RhythmVisualizer } from './RhythmVisualizer';
import { AudioRecorder } from './AudioRecorder';
import { suggestRasa, suggestRasaLocal } from '../services/geminiService';

interface Mantra {
  id: number;
  text: string;
  rasa: string;
  timestamp: string;
  status: 'pending' | 'verified';
}

export function MantraLabeller() {
  const [mantraText, setMantraText] = useState('');
  const [selectedRasa, setSelectedRasa] = useState('');
  const [mantras, setMantras] = useState<Mantra[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'verified'>('all');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{ rasa: string; confidence: number; explanation: string } | null>(null);

  const rasas = [
    { name: 'Śānta', emoji: '🕊️', meaning: 'Peace' },
    { name: 'Vīra', emoji: '⚔️', meaning: 'Courage' },
    { name: 'Karuna', emoji: '💚', meaning: 'Compassion' },
    { name: 'Adbhuta', emoji: '✨', meaning: 'Wonder' },
    { name: 'Hāsya', emoji: '😊', meaning: 'Joy' },
    { name: 'Raudra', emoji: '🔥', meaning: 'Fierce' },
    { name: 'Bibhatsa', emoji: '😖', meaning: 'Aversion' },
    { name: 'Bhayanaka', emoji: '😨', meaning: 'Fear' }
  ];

  // Load saved mantras from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('aigaane_mantras');
    if (saved) {
      try {
        setMantras(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load mantras', e);
      }
    }
  }, []);

  // Save mantras to localStorage
  useEffect(() => {
    localStorage.setItem('aigaane_mantras', JSON.stringify(mantras));
  }, [mantras]);

  const saveMantra = () => {
    if (!mantraText.trim() || !selectedRasa) {
      alert('Please enter mantra and select a Rasa');
      return;
    }
    
    const newMantra: Mantra = {
      id: Date.now(),
      text: mantraText,
      rasa: selectedRasa,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    
    setMantras([newMantra, ...mantras]);
    setMantraText('');
    setSelectedRasa('');
    setAiSuggestion(null);
    alert('✅ Mantra saved!');
  };

  const verifyMantra = (id: number) => {
    setMantras(mantras.map(m => m.id === id ? { ...m, status: 'verified' as const } : m));
  };

  const deleteMantra = (id: number) => {
    if (confirm('Delete this mantra?')) {
      setMantras(mantras.filter(m => m.id !== id));
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(mantras, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aigaane_mantras_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    alert(`📥 Exported ${mantras.length} mantras!`);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result;
        if (typeof result !== 'string') throw new Error('Invalid file content');
        const imported = JSON.parse(result);
        if (!Array.isArray(imported)) throw new Error('Invalid format');
        
        const existingIds = new Set(mantras.map(m => m.id));
        const newMantras = imported.filter((m: Mantra) => !existingIds.has(m.id));
        
        if (newMantras.length === 0) {
          alert('No new mantras to import (all already exist)');
          return;
        }
        
        setMantras([...newMantras, ...mantras]);
        alert(`📥 Imported ${newMantras.length} new mantras! Total: ${mantras.length + newMantras.length}`);
        event.target.value = '';
      } catch (error) {
        alert('Error importing file. Please make sure it\'s a valid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const getAISuggestion = async () => {
    if (!mantraText.trim()) {
      alert('Please enter a mantra first');
      return;
    }
    
    setIsAILoading(true);
    setAiSuggestion(null);
    
    try {
      let suggestion = await suggestRasa(mantraText);
      if (!suggestion) {
        suggestion = suggestRasaLocal(mantraText);
      }
      
      if (suggestion) {
        setAiSuggestion({
          rasa: suggestion.rasa,
          confidence: suggestion.confidence,
          explanation: suggestion.explanation
        });
        setSelectedRasa(suggestion.rasa);
      } else {
        alert('Could not determine Rasa. Please select manually.');
      }
    } catch (error) {
      console.error('AI suggestion error:', error);
      alert('AI suggestion failed. Please select Rasa manually.');
    } finally {
      setIsAILoading(false);
    }
  };

  const handleRecordingComplete = (_blob: Blob, _url: string) => {
    console.log('Recording saved!');
    alert('✅ Mantra recording saved! You can now type the mantra text below.');
  };

  const stats = {
    total: mantras.length,
    verified: mantras.filter(m => m.status === 'verified').length,
    pending: mantras.filter(m => m.status === 'pending').length
  };

  const filteredMantras = mantras.filter(m => {
    if (filter === 'pending') return m.status === 'pending';
    if (filter === 'verified') return m.status === 'verified';
    return true;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#F5E6D3', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <h1 style={{ textAlign: 'center', color: '#4B0082', fontSize: '48px', marginBottom: '8px' }}>
          🕉️ Aigaane Vedic Sanctuary
        </h1>
        <p style={{ textAlign: 'center', marginBottom: '32px', color: '#666' }}>
          Semi-Automated Mantra Labelling System
        </p>

        {/* Stats Dashboard */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4B0082' }}>{stats.total}</div>
            <div>Total Mantras</div>
          </div>
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'green' }}>{stats.verified}</div>
            <div>Verified ✅</div>
          </div>
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'orange' }}>{stats.pending}</div>
            <div>Pending ⏳</div>
          </div>
        </div>

        {/* Rhythm Visualizer Section */}
        <div style={{ background: '#1a1a2e', padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
          <RhythmVisualizer 
            isPlaying={isAudioPlaying} 
            bpm={72}
            onBeat={() => console.log('Beat detected!')}
          />
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <button
              onClick={() => setIsAudioPlaying(!isAudioPlaying)}
              style={{
                padding: '10px 24px',
                background: isAudioPlaying ? '#dc2626' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              {isAudioPlaying ? '⏹️ Stop Rhythm' : '▶️ Start Rhythm Visualizer'}
            </button>
          </div>
        </div>

        {/* Audio Recorder Section */}
        <AudioRecorder onRecordingComplete={handleRecordingComplete} />

        {/* Add New Mantra Section */}
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', marginBottom: '24px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '16px' }}>Add New Mantra</h2>
          
          <textarea
            value={mantraText}
            onChange={(e) => setMantraText(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px', 
              marginBottom: '16px', 
              borderRadius: '8px', 
              border: '1px solid #ccc',
              fontSize: '16px',
              fontFamily: 'monospace'
            }}
            rows={3}
            placeholder="Enter mantra in Devanagari or transliteration... Example: ॐ नमः शिवाय"
          />

          {/* AI Suggestion Button */}
          <div style={{ marginBottom: '16px' }}>
            <button
              onClick={getAISuggestion}
              disabled={isAILoading || !mantraText.trim()}
              style={{
                width: '100%',
                padding: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: isAILoading || !mantraText.trim() ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: isAILoading || !mantraText.trim() ? 0.6 : 1
              }}
            >
              <Sparkles size={18} />
              {isAILoading ? '🤔 Analyzing Mantra...' : '✨ AI Suggest Rasa'}
            </button>
            
            {aiSuggestion && (
              <div style={{
                marginTop: '12px',
                padding: '12px',
                background: '#e8f4f8',
                borderRadius: '8px',
                borderLeft: '4px solid #667eea'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>🤖 AI Suggestion:</strong>
                  <span style={{
                    padding: '4px 12px',
                    background: '#4B0082',
                    color: 'white',
                    borderRadius: '20px',
                    fontSize: '14px'
                  }}>
                    {aiSuggestion.rasa} ({(aiSuggestion.confidence * 100).toFixed(0)}% confidence)
                  </span>
                </div>
                <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                  {aiSuggestion.explanation}
                </p>
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '16px' }}>
            {rasas.map(rasa => (
              <button
                key={rasa.name}
                onClick={() => setSelectedRasa(rasa.name)}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: '2px solid',
                  borderColor: selectedRasa === rasa.name ? '#4B0082' : '#ccc',
                  background: selectedRasa === rasa.name ? '#4B0082' : 'white',
                  color: selectedRasa === rasa.name ? 'white' : 'black',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                {rasa.emoji} {rasa.name}
                <div style={{ fontSize: '10px', opacity: 0.7 }}>{rasa.meaning}</div>
              </button>
            ))}
          </div>

          <button 
            onClick={saveMantra} 
            style={{ 
              width: '100%', 
              padding: '12px', 
              background: '#10b981', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Save size={18} /> Save Mantra
          </button>
        </div>

        {/* Export/Import Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <button 
            onClick={exportData} 
            style={{ 
              padding: '12px', 
              background: '#4B0082', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Download size={18} /> Export JSON ({stats.total} mantras)
          </button>
          
          <label style={{ 
            padding: '12px', 
            background: '#3b82f6', 
            color: 'white', 
            borderRadius: '8px', 
            cursor: 'pointer', 
            textAlign: 'center',
            fontSize: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}>
            <Upload size={18} /> Import JSON
            <input type="file" accept=".json" onChange={importData} style={{ display: 'none' }} />
          </label>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button 
            onClick={() => setFilter('all')} 
            style={{ 
              padding: '8px 16px', 
              background: filter === 'all' ? '#4B0082' : 'white', 
              color: filter === 'all' ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            All ({stats.total})
          </button>
          <button 
            onClick={() => setFilter('pending')} 
            style={{ 
              padding: '8px 16px', 
              background: filter === 'pending' ? '#4B0082' : 'white', 
              color: filter === 'pending' ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Pending ({stats.pending})
          </button>
          <button 
            onClick={() => setFilter('verified')} 
            style={{ 
              padding: '8px 16px', 
              background: filter === 'verified' ? '#4B0082' : 'white', 
              color: filter === 'verified' ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Verified ({stats.verified})
          </button>
        </div>

        {/* Saved Mantras List */}
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: '16px' }}>Saved Mantras</h3>
          
          {filteredMantras.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              No mantras yet. Add your first mantra above! 🙏
            </p>
          ) : (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {filteredMantras.map(mantra => (
                <div key={mantra.id} style={{ padding: '12px', borderBottom: '1px solid #eee', marginBottom: '8px' }}>
                  <p style={{ marginBottom: '8px', fontSize: '14px' }}>{mantra.text}</p>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ 
                      padding: '2px 8px', 
                      background: '#f0f0f0', 
                      borderRadius: '4px', 
                      fontSize: '12px' 
                    }}>
                      {mantra.rasa}
                    </span>
                    {mantra.status === 'pending' && (
                      <button 
                        onClick={() => verifyMantra(mantra.id)} 
                        style={{ 
                          color: '#10b981', 
                          cursor: 'pointer', 
                          background: 'none', 
                          border: 'none',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <CheckCircle size={14} /> Verify
                      </button>
                    )}
                    <button 
                      onClick={() => deleteMantra(mantra.id)} 
                      style={{ 
                        color: '#ef4444', 
                        cursor: 'pointer', 
                        background: 'none', 
                        border: 'none',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
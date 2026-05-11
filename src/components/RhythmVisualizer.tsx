import React, { useEffect, useState } from 'react';

interface RhythmVisualizerProps {
  isPlaying: boolean;
  bpm?: number;
  onBeat?: () => void;
}

const RHYTHM_COLORS = {
  STRONG_BEAT: '#FF9933',
  WEAK_BEAT: '#CCCCCC',
};

export const RhythmVisualizer: React.FC<RhythmVisualizerProps> = ({ 
  isPlaying, 
  bpm = 72,
  onBeat 
}) => {
  const [bars, setBars] = useState<number[]>(Array(16).fill(0));

  const pattern = [
    { type: 'strong', height: 80 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'strong', height: 80 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'strong', height: 80 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'strong', height: 80 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 },
    { type: 'weak', height: 40 }
  ];

  useEffect(() => {
    if (!isPlaying) return;

    let currentBeat = 0;
    const interval = setInterval(() => {
      currentBeat = (currentBeat + 1) % pattern.length;
      if (currentBeat === 0 && onBeat) onBeat();
      
      setBars(prevBars => 
        prevBars.map((_, idx) => 
          idx === currentBeat ? pattern[currentBeat].height : Math.max(0, prevBars[idx] - 5)
        )
      );
    }, (60000 / bpm) / 4);

    return () => clearInterval(interval);
  }, [isPlaying, bpm, pattern.length, onBeat]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      gap: '4px',
      padding: '20px',
      background: '#1a1a2e',
      borderRadius: '12px',
      minHeight: '120px'
    }}>
      {bars.map((height, index) => (
        <div
          key={index}
          style={{
            width: '30px',
            height: `${height}px`,
            backgroundColor: pattern[index].type === 'strong' 
              ? RHYTHM_COLORS.STRONG_BEAT 
              : RHYTHM_COLORS.WEAK_BEAT,
            borderRadius: '4px 4px 0 0',
            transition: 'height 0.05s ease-out',
            opacity: isPlaying ? 1 : 0.5
          }}
        />
      ))}
    </div>
  );
};
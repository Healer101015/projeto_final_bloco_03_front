import React, { useState, useEffect, useRef } from 'react';
import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';

const MusicPlayer = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioContextRef = useRef(null);
  const isPlayingRef = useRef(false);

  // 1-minute long melancholic melody in A minor
  const melody = [
    // Section 1: Am (Slow intro)
    { note: 220.00, duration: 0.8 }, // A3
    { note: 261.63, duration: 0.8 }, // C4
    { note: 329.63, duration: 0.8 }, // E4
    { note: 440.00, duration: 0.8 }, // A4
    
    // Section 2: Dm
    { note: 293.66, duration: 0.8 }, // D4
    { note: 349.23, duration: 0.8 }, // F4
    { note: 440.00, duration: 0.8 }, // A4
    { note: 587.33, duration: 0.8 }, // D5
    
    // Section 3: G
    { note: 196.00, duration: 0.8 }, // G3
    { note: 246.94, duration: 0.8 }, // B3
    { note: 293.66, duration: 0.8 }, // D4
    { note: 392.00, duration: 0.8 }, // G4
    
    // Section 4: C
    { note: 261.63, duration: 0.8 }, // C4
    { note: 329.63, duration: 0.8 }, // E4
    { note: 392.00, duration: 0.8 }, // G4
    { note: 523.25, duration: 0.8 }, // C5
    
    // Section 5: F
    { note: 174.61, duration: 0.8 }, // F3
    { note: 220.00, duration: 0.8 }, // A3
    { note: 261.63, duration: 0.8 }, // C4
    { note: 349.23, duration: 0.8 }, // F4
    
    // Section 6: Bdim
    { note: 246.94, duration: 0.8 }, // B3
    { note: 293.66, duration: 0.8 }, // D4
    { note: 349.23, duration: 0.8 }, // F4
    { note: 493.88, duration: 0.8 }, // B4
    
    // Section 7: E (Dominant)
    { note: 164.81, duration: 0.8 }, // E3
    { note: 207.65, duration: 0.8 }, // G#3
    { note: 246.94, duration: 0.8 }, // B3
    { note: 329.63, duration: 0.8 }, // E4
    
    // Section 8: Am (Resolution)
    { note: 220.00, duration: 0.8 }, // A3
    { note: 261.63, duration: 0.8 }, // C4
    { note: 329.63, duration: 0.8 }, // E4
    { note: 440.00, duration: 1.6 }, // A4 (Longer)

    // Section 9: Descending sad scale
    { note: 523.25, duration: 0.8 }, // C5
    { note: 493.88, duration: 0.8 }, // B4
    { note: 440.00, duration: 0.8 }, // A4
    { note: 392.00, duration: 0.8 }, // G4
    { note: 349.23, duration: 0.8 }, // F4
    { note: 329.63, duration: 0.8 }, // E4
    { note: 293.66, duration: 0.8 }, // D4
    { note: 261.63, duration: 0.8 }, // C4
    { note: 246.94, duration: 0.8 }, // B3
    { note: 220.00, duration: 1.6 }, // A3

    // Section 10: Arpeggio variation (Higher)
    { note: 440.00, duration: 0.4 }, // A4
    { note: 523.25, duration: 0.4 }, // C5
    { note: 659.25, duration: 0.4 }, // E5
    { note: 880.00, duration: 0.8 }, // A5
    { note: 659.25, duration: 0.4 }, // E5
    { note: 523.25, duration: 0.4 }, // C5

    // Section 11: Dm variation
    { note: 587.33, duration: 0.4 }, // D5
    { note: 698.46, duration: 0.4 }, // F5
    { note: 880.00, duration: 0.8 }, // A5
    { note: 698.46, duration: 0.4 }, // F5
    { note: 587.33, duration: 0.4 }, // D5

    // Section 12: E7 (Climax)
    { note: 329.63, duration: 0.4 }, // E4
    { note: 415.30, duration: 0.4 }, // G#4
    { note: 493.88, duration: 0.4 }, // B4
    { note: 587.33, duration: 0.4 }, // D5
    { note: 659.25, duration: 0.8 }, // E5
    
    // Final Resolution
    { note: 440.00, duration: 3.0 }, // A4 (Very long fade out)
  ];

  const playMelody = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    
    if (isPlayingRef.current) return;
    isPlayingRef.current = true;

    const playNote = (index) => {
      if (!isPlayingRef.current) return;

      const item = melody[index % melody.length];
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'square'; // Chiptune sound
      osc.frequency.setValueAtTime(item.note, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.01, ctx.currentTime); // Soft
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + item.duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + item.duration);
      
      setTimeout(() => {
        playNote(index + 1);
      }, item.duration * 1000);
    };

    playNote(0);
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    
    if (!newMuted) {
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      playMelody();
    } else {
      isPlayingRef.current = false;
    }
  };

  return (
    <button
      onClick={toggleMute}
      className="text-amber-500 hover:text-amber-400 transition-colors flex items-center justify-center w-10 h-10 rounded-full bg-stone-800 border-2 border-stone-700 hover:border-amber-600 shadow-md"
      title={isMuted ? "Ligar Música" : "Mutar Música"}
    >
      {isMuted ? (
        <SpeakerSlash size={22} weight="fill" className="text-stone-500" />
      ) : (
        <SpeakerHigh size={22} weight="fill" className="animate-pulse text-amber-500" />
      )}
    </button>
  );
};

export default MusicPlayer;

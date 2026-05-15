import React, { useState, useEffect, useRef } from 'react';
import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';

const MusicPlayer = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioContextRef = useRef(null);
  const isPlayingRef = useRef(false);

  // Melancolic A minor melody (longer to be less repetitive)
  const melody = [
    // Part A: Am
    { note: 220.00, duration: 0.6 }, // A3
    { note: 261.63, duration: 0.6 }, // C4
    { note: 329.63, duration: 0.6 }, // E4
    { note: 440.00, duration: 0.6 }, // A4
    // Part B: Dm
    { note: 293.66, duration: 0.6 }, // D4
    { note: 349.23, duration: 0.6 }, // F4
    { note: 440.00, duration: 0.6 }, // A4
    { note: 587.33, duration: 0.6 }, // D5
    // Part C: Em
    { note: 329.63, duration: 0.6 }, // E4
    { note: 392.00, duration: 0.6 }, // G4
    { note: 493.88, duration: 0.6 }, // B4
    { note: 659.25, duration: 0.6 }, // E5
    // Part D: Resolution Am
    { note: 440.00, duration: 0.6 }, // A4
    { note: 329.63, duration: 0.6 }, // E4
    { note: 261.63, duration: 0.6 }, // C4
    { note: 220.00, duration: 1.2 }, // A3 (longer pause at the end)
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
      
      gain.gain.setValueAtTime(0.01, ctx.currentTime); // Even softer for melancholic feel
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

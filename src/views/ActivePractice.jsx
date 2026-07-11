import React, { useState, useEffect, useRef } from 'react';

export default function ActivePractice({ exercise, onCompleteRep }) {
  const [bpm, setBpm] = useState(exercise?.bpm || 120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reps, setReps] = useState(14);
  const maxReps = 20;
  const [accuracy, setAccuracy] = useState(98.4);
  const [isRecording, setIsRecording] = useState(true);
  const [mixValue, setMixValue] = useState(70);
  const [gainValue, setGainValue] = useState(85);
  
  // Metronome beat indicator states
  const [activeBeat, setActiveBeat] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  
  // Concentric ripple rings list
  const [ripples, setRipples] = useState([]);
  
  // Audio context for synthesizing click sound
  const audioContextRef = useRef(null);

  // Playhead scrolling state
  const [playheadPercent, setPlayheadPercent] = useState(33.3);
  const playheadIntervalRef = useRef(null);

  // Synchronize BPM when exercise changes
  useEffect(() => {
    if (exercise?.bpm) {
      setBpm(exercise.bpm);
    }
  }, [exercise]);

  // Metronome Pulse & Audio Click & Water Ripple logic
  useEffect(() => {
    let metronomeInterval;
    if (isPlaying) {
      const intervalMs = 60000 / bpm;
      metronomeInterval = setInterval(() => {
        // Toggle beats (1, 2, 3, 4)
        setActiveBeat(prev => (prev + 1) % 4);
        setPulseCount(prev => prev + 1);

        // Spawn a new concentric ripple ring
        const rippleId = Date.now() + Math.random();
        setRipples(prev => [...prev, rippleId]);
        setTimeout(() => {
          setRipples(prev => prev.filter(id => id !== rippleId));
        }, 800);

        // Web Audio API click sound
        if (isAudioEnabled) {
          try {
            if (!audioContextRef.current) {
              audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
            }
            const ctx = audioContextRef.current;
            if (ctx.state === 'suspended') {
              ctx.resume();
            }
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            // Alternate pitch for first beat of measure
            const isDownbeat = activeBeat === 3;
            osc.frequency.setValueAtTime(isDownbeat ? 1200 : 800, ctx.currentTime);
            
            // Adjust volume based on mix fader
            const volume = (mixValue / 100) * 0.3;
            gainNode.gain.setValueAtTime(volume, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

            osc.start();
            osc.stop(ctx.currentTime + 0.05);
          } catch (e) {
            console.error('Audio click failed:', e);
          }
        }
      }, intervalMs);
    } else {
      setActiveBeat(0);
      setRipples([]);
    }
    return () => clearInterval(metronomeInterval);
  }, [isPlaying, bpm, isAudioEnabled, activeBeat, mixValue]);

  // Playhead animation logic
  useEffect(() => {
    if (isPlaying) {
      const stepTime = 100; // ms
      playheadIntervalRef.current = setInterval(() => {
        setPlayheadPercent(prev => {
          let next = prev + (bpm / 120) * 0.5;
          if (next >= 100) {
            next = 0;
            // Complete a rep when playhead wraps around
            setReps(r => r + 1);
            setAccuracy(acc => Math.min(100, Math.max(90, Number((acc + (Math.random() * 2 - 1)).toFixed(1)))));
          }
          return next;
        });
      }, stepTime);
    } else {
      if (playheadIntervalRef.current) {
        clearInterval(playheadIntervalRef.current);
      }
    }
    return () => {
      if (playheadIntervalRef.current) {
        clearInterval(playheadIntervalRef.current);
      }
    };
  }, [isPlaying, bpm]);

  // Synchronize completed reps to parent App state safely using a useEffect hook
  useEffect(() => {
    onCompleteRep(reps);
  }, [reps, onCompleteRep]);

  const togglePlayback = () => {
    if (!isAudioEnabled) {
      setIsAudioEnabled(true);
    }
    setIsPlaying(prev => !prev);
  };

  const handleBpmChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 40 && val <= 240) {
      setBpm(val);
    }
  };

  const addManualRep = () => {
    setReps(r => Math.min(maxReps, r + 1));
  };

  const resetReps = () => {
    setReps(0);
  };

  // Check notes highlight state based on playhead position
  const getNoteColor = (startPct, endPct, baseColor) => {
    const isPassing = playheadPercent >= startPct && playheadPercent <= endPct;
    if (isPassing) {
      return 'text-secondary scale-120 drop-shadow-[0_0_12px_#00f5ff] font-bold transition-all duration-150';
    }
    return `${baseColor} opacity-75 transition-all duration-300`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Head section */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-headline-sm text-lg font-black tracking-widest text-primary uppercase">
          AXON.CORE // PRACTICE SYSTEM
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/5">
            <span className={`w-2 h-2 rounded-full ${isRecording ? 'bg-error led-active animate-pulse' : 'bg-outline'}`}></span>
            <span className="font-mono-data text-[10px] tracking-wider text-on-surface-variant font-bold">
              {isRecording ? 'REC_ACTIVE' : 'REC_STDBY'}
            </span>
          </div>
          <button 
            onClick={() => setIsAudioEnabled(prev => !prev)}
            className={`font-mono-data text-[10px] tracking-wider px-3.5 py-1.5 rounded-full border transition-all active:scale-95 duration-200 cursor-pointer ${
              isAudioEnabled 
                ? 'border-secondary bg-secondary/15 text-secondary shadow-[0_0_10px_rgba(0,245,255,0.2)]' 
                : 'border-white/10 text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {isAudioEnabled ? 'SOUND_ON' : 'SOUND_OFF'}
          </button>
        </div>
      </div>

      {/* Dashboard Header / Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Metronome Visualizer with Ripple Rings */}
        <div className="md:col-span-1 glass-panel p-5 flex flex-col items-center justify-center relative overflow-hidden rounded-2xl min-h-[190px]">
          <span className="font-label-md text-xs text-on-surface-variant self-start mb-4 uppercase tracking-wider font-semibold">
            Pulse Generator
          </span>
          
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Concentric ripples */}
            {ripples.map((id) => (
              <div key={id} className="metronome-pulse-ripple"></div>
            ))}
            
            <div className="absolute inset-0 border border-white/8 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.02)]"></div>
            <input
              type="number"
              value={bpm}
              onChange={handleBpmChange}
              className="font-headline-lg text-4xl text-secondary-fixed bg-transparent text-center border-none outline-none w-20 z-10 font-black tracking-tighter drop-shadow-[0_0_8px_rgba(0,245,255,0.3)]"
              min="40"
              max="240"
            />
          </div>
          
          {/* Beat indicator LEDs */}
          <div className="mt-5 flex gap-2.5 z-10">
            {[0, 1, 2, 3].map((b) => (
              <div 
                key={b}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-100 ${
                  isPlaying && activeBeat === b 
                    ? 'bg-secondary led-active scale-120' 
                    : 'bg-white/10 shadow-inner'
                }`}
              ></div>
            ))}
          </div>
          
          {/* BPM Slider */}
          <div className="w-full mt-4 px-2 z-10">
            <input 
              type="range" 
              min="40" 
              max="240" 
              value={bpm} 
              onChange={handleBpmChange}
              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-secondary transition-all"
            />
          </div>
        </div>

        {/* Accuracy Stats */}
        <div className="md:col-span-1 glass-panel p-5 flex flex-col justify-between rounded-2xl">
          <div>
            <span className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
              Real-time Accuracy
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-headline-lg text-5xl font-black text-primary drop-shadow-[0_0_10px_rgba(129,140,248,0.2)]">
                {accuracy}
              </span>
              <span className="font-label-md text-xs text-primary/60">%</span>
            </div>
          </div>
          <div>
            <div className="w-full bg-white/5 h-1.5 mt-4 rounded-full overflow-hidden">
              <div 
                className="bg-primary h-full transition-all duration-300 rounded-full" 
                style={{ width: `${accuracy}%`, boxShadow: '0 0 8px rgba(129, 140, 248, 0.4)' }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono-data text-on-surface-variant mt-2.5 opacity-85">
              <span>MIN_ACC: 92.0%</span>
              <span className="text-secondary font-bold">NOMINAL</span>
            </div>
          </div>
        </div>

        {/* Reps Counter */}
        <div className="md:col-span-1 glass-panel p-5 flex flex-col justify-between rounded-2xl">
          <div className="flex justify-between items-start">
            <div>
              <span className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                Reps Completed
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="font-headline-lg text-5xl font-black text-tertiary drop-shadow-[0_0_10px_rgba(253,164,175,0.2)]">
                  {reps}
                </span>
                <span className="font-label-md text-xs text-tertiary/60">/ {maxReps}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={addManualRep}
                className="bg-tertiary/10 border border-tertiary/30 hover:bg-tertiary/20 hover:border-tertiary/50 transition-all text-tertiary font-mono-data text-[10px] px-2.5 py-1 rounded-lg cursor-pointer"
              >
                +1 REP
              </button>
              <button 
                onClick={resetReps}
                className="border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all text-on-surface-variant hover:text-on-surface font-mono-data text-[10px] px-2.5 py-1 rounded-lg cursor-pointer"
              >
                RESET
              </button>
            </div>
          </div>
          <div>
            <div className="flex gap-1.5 mt-4">
              {Array.from({ length: 10 }).map((_, idx) => {
                const stepVal = (idx + 1) * 2;
                const isComplete = reps >= stepVal;
                const isCurrent = reps === stepVal - 1 || reps === stepVal;
                return (
                  <div 
                    key={idx}
                    className={`flex-1 h-2 rounded-full transition-all duration-500 ${
                      isComplete 
                        ? 'bg-tertiary shadow-[0_0_8px_rgba(253,164,175,0.4)]' 
                        : isCurrent && reps > 0
                        ? 'bg-tertiary/50 animate-pulse'
                        : 'bg-white/5'
                    }`}
                  ></div>
                );
              })}
            </div>
            <p className="text-[10px] font-mono-data text-on-surface-variant mt-2 text-right uppercase tracking-wider">
              {reps >= maxReps ? 'GOAL COMPLETED' : `${Math.round((reps/maxReps)*100)}% TO TARGET`}
            </p>
          </div>
        </div>

        {/* Focus Level / Technique Heatmap */}
        <div className="md:col-span-1 glass-panel p-5 flex flex-col rounded-2xl">
          <span className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider font-semibold mb-3">
            Technique Focus
          </span>
          <div className="flex-grow flex items-end gap-2.5">
            <div className="flex-1 bg-primary/20 h-[30%] rounded-md hover:bg-primary/40 cursor-pointer transition-all duration-300" title="Pick Angle"></div>
            <div className="flex-1 bg-primary/30 h-[50%] rounded-md hover:bg-primary/50 cursor-pointer transition-all duration-300" title="String Crossing"></div>
            <div className="flex-1 bg-primary/50 h-[80%] rounded-md hover:bg-primary/70 cursor-pointer transition-all duration-300" title="Muting Accuracy"></div>
            <div className="flex-1 bg-primary h-[95%] rounded-md hover:brightness-110 cursor-pointer transition-all duration-300 shadow-[0_0_12px_rgba(99,102,241,0.3)]" title="Timing Synchrony"></div>
            <div className="flex-1 bg-primary/50 h-[70%] rounded-md hover:bg-primary/70 cursor-pointer transition-all duration-300" title="Fret Pressure"></div>
            <div className="flex-1 bg-primary/30 h-[40%] rounded-md hover:bg-primary/50 cursor-pointer transition-all duration-300" title="Thumb Position"></div>
          </div>
        </div>
      </div>

      {/* Main Content Area: Notation/Tablature View */}
      <div className="flex-grow glass-panel p-6 relative overflow-hidden flex flex-col rounded-2xl min-h-[300px]">
        
        {/* Glow ambient nodes behind music lines */}
        <div className="absolute top-[40%] left-[25%] w-24 h-24 rounded-full bg-secondary/5 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[30%] w-32 h-32 rounded-full bg-primary/5 blur-2xl pointer-events-none"></div>

        <div className="flex justify-between items-center mb-6 relative z-10">
          <div className="flex items-center gap-4">
            <h2 className="font-headline-sm text-lg font-black text-on-surface">
              Exercise: {exercise?.title || 'Phrygian Sweep Pattern'}
            </h2>
            <span className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-mono-data border border-white/5">
              {exercise?.id || 'AX-772'}
            </span>
          </div>
          <div className="flex gap-2">
            <button className="p-2 border border-white/5 rounded-xl hover:bg-white/5 active:scale-95 transition-all text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined text-sm">zoom_in</span>
            </button>
            <button className="p-2 border border-white/5 rounded-xl hover:bg-white/5 active:scale-95 transition-all text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined text-sm">fullscreen</span>
            </button>
          </div>
        </div>

        {/* Notation View Staff + Tablature */}
        <div className="flex-1 flex flex-col justify-center gap-14 relative my-8 min-h-[160px] px-8 border-l border-r border-white/5">
          
          {/* Scrolling playhead */}
          <div 
            className="absolute top-0 bottom-0 w-[2px] bg-secondary z-20 transition-all duration-100 ease-linear shadow-[0_0_8px_#00f5ff]"
            style={{ left: `${playheadPercent}%` }}
          >
            <div className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-secondary led-active"></div>
            <div className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-secondary led-active"></div>
          </div>

          {/* Music Staff lines */}
          <div className="w-full flex flex-col gap-[12px] relative z-10">
            {[1, 2, 3, 4, 5].map((l) => (
              <div key={l} className="notation-line w-full"></div>
            ))}
            
            {/* Note Symbols rendering overlay */}
            <div className="absolute inset-0 flex items-center justify-between px-12 pointer-events-none z-10">
              <span className={`material-symbols-outlined text-3.5xl ${getNoteColor(0, 20, 'text-on-surface')}`}>music_note</span>
              <span className={`material-symbols-outlined text-3.5xl ${getNoteColor(20, 40, 'text-primary')}`} style={{ fontVariationSettings: "'FILL' 1" }}>music_note</span>
              <span className={`material-symbols-outlined text-3.5xl ${getNoteColor(40, 60, 'text-on-surface')}`}>music_note</span>
              <span className={`material-symbols-outlined text-3.5xl ${getNoteColor(60, 80, 'text-secondary')}`} style={{ fontVariationSettings: "'FILL' 1" }}>music_note</span>
              <span className={`material-symbols-outlined text-3.5xl ${getNoteColor(80, 100, 'text-primary')}`}>music_note</span>
            </div>
          </div>

          {/* Tablature lines */}
          <div className="w-full flex flex-col gap-[14px] relative z-10 opacity-70">
            {[1, 2, 3, 4, 5, 6].map((l) => (
              <div key={l} className="notation-line w-full"></div>
            ))}
            
            {/* Tab Fret numbers */}
            <div className="absolute inset-0 flex items-center justify-between px-12 font-mono-data text-xs z-10">
              <span className={`bg-background/90 border border-white/5 px-2 py-0.5 rounded transition-all ${playheadPercent >= 0 && playheadPercent < 20 ? 'text-secondary scale-125 font-bold shadow-[0_0_10px_#00f5ff]' : ''}`}>12</span>
              <span className={`bg-background/90 border border-white/5 px-2 py-0.5 rounded transition-all ${playheadPercent >= 20 && playheadPercent < 40 ? 'text-primary scale-125 font-bold shadow-[0_0_10px_rgba(99,102,241,0.4)]' : ''}`}>15</span>
              <span className={`bg-background/90 border border-white/5 px-2 py-0.5 rounded transition-all ${playheadPercent >= 40 && playheadPercent < 60 ? 'text-secondary scale-125 font-bold shadow-[0_0_10px_#00f5ff]' : ''}`}>14</span>
              <span className={`bg-background/90 border border-white/5 px-2 py-0.5 rounded transition-all ${playheadPercent >= 60 && playheadPercent < 80 ? 'text-primary scale-125 font-bold shadow-[0_0_10px_rgba(99,102,241,0.4)]' : ''}`}>12</span>
              <span className={`bg-background/90 border border-white/5 px-2 py-0.5 rounded transition-all ${playheadPercent >= 80 && playheadPercent <= 100 ? 'text-secondary scale-125 font-bold shadow-[0_0_10px_#00f5ff]' : ''}`}>10</span>
            </div>
          </div>
        </div>

        {/* Timeline details */}
        <div className="mt-4 flex items-center justify-between font-mono-data text-xs text-on-surface-variant border-t border-white/5 pt-4 relative z-10">
          <span>BAR {String(Math.floor(playheadPercent / 6.25) + 1).padStart(2, '0')} / 16</span>
          <div className="flex gap-4">
            {accuracy < 94 ? (
              <span className="text-error flex items-center gap-1.5 font-bold">
                <span className="w-2.5 h-2.5 bg-error rounded-full led-active"></span> 
                SWEEP LAG DETECTED
              </span>
            ) : (
              <span className="text-secondary flex items-center gap-1.5 font-bold">
                <span className="w-2.5 h-2.5 bg-secondary rounded-full led-active"></span> 
                TIMING LOCKED
              </span>
            )}
            <span className="text-primary font-semibold">MODE // SYNCHRONOUS</span>
          </div>
        </div>
      </div>

      {/* Studio-style Floating Footer Panel */}
      <footer className="mt-8 w-full bg-surface/85 backdrop-blur-xl border border-white/7 rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center gap-6 z-40 shadow-[0_20px_45px_rgba(0,0,0,0.6)] md:fixed md:bottom-28 md:left-1/2 md:-translate-x-1/2 md:max-w-5xl md:w-[calc(100%-4rem)] md:mt-0">
        {/* Playback Controls */}
        <div className="flex items-center gap-4.5">
          <button 
            onClick={() => setPlayheadPercent(0)}
            className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:bg-white/5 hover:text-secondary transition-all active:scale-90 text-on-surface cursor-pointer"
            title="Rewind"
          >
            <span className="material-symbols-outlined text-lg">skip_previous</span>
          </button>
          
          <button 
            onClick={togglePlayback}
            className="w-13 h-13 flex items-center justify-center bg-secondary text-on-primary hover:brightness-110 shadow-lg shadow-secondary/20 transition-all active:scale-95 rounded-full cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            <span className="material-symbols-outlined text-2.5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          <button 
            onClick={() => setPlayheadPercent(99)}
            className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:bg-white/5 hover:text-secondary transition-all active:scale-90 text-on-surface cursor-pointer"
            title="Skip to End"
          >
            <span className="material-symbols-outlined text-lg">skip_next</span>
          </button>
        </div>

        {/* Progress Timeline */}
        <div className="flex-1 w-full md:w-auto flex flex-col gap-2">
          <div className="flex justify-between font-mono-data text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
            <span>PLAYBACK TIMELINE</span>
            <span>02:14 / 05:00</span>
          </div>
          <div 
            className="w-full h-2.5 bg-white/5 border border-white/5 overflow-hidden relative rounded-full cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = ((e.clientX - rect.left) / rect.width) * 100;
              setPlayheadPercent(percent);
            }}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-secondary shadow-[0_0_8px_#00f5ff] transition-all duration-100 ease-out rounded-full" 
              style={{ width: `${playheadPercent}%` }}
            ></div>
            <div className="absolute top-0 left-[30%] h-full w-[2.5px] bg-error" title="Historical Error Point"></div>
          </div>
        </div>

        {/* Technical Faders (Gain / Mix) */}
        <div className="hidden lg:flex items-center gap-8 px-6 border-l border-white/10">
          <div className="flex flex-col items-center gap-2">
            <span className="font-label-md text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Mix</span>
            <div className="flex items-center gap-2.5">
              <input 
                type="range" 
                max="100" 
                min="0" 
                value={mixValue}
                onChange={(e) => setMixValue(parseInt(e.target.value))}
                className="appearance-none w-24 h-[2px] bg-white/10 fader-thumb outline-none cursor-pointer accent-secondary"
              />
              <span className="font-mono-data text-[10px] text-secondary font-bold w-6">{mixValue}</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="font-label-md text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Gain</span>
            <div className="flex items-center gap-2.5">
              <input 
                type="range" 
                max="100" 
                min="0" 
                value={gainValue}
                onChange={(e) => setGainValue(parseInt(e.target.value))}
                className="appearance-none w-24 h-[2px] bg-white/10 fader-thumb outline-none cursor-pointer accent-secondary"
              />
              {/* LED visual feedback fader caps */}
              <div className="flex items-center gap-0.5">
                <div className={`h-4.5 w-1.5 rounded-sm ${gainValue > 20 ? 'bg-secondary' : 'bg-white/10'}`}></div>
                <div className={`h-4.5 w-1.5 rounded-sm ${gainValue > 50 ? 'bg-secondary' : 'bg-white/10'}`}></div>
                <div className={`h-4.5 w-1.5 rounded-sm ${gainValue > 80 ? 'bg-primary' : 'bg-white/10'}`}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recording Controls */}
        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
          <button 
            onClick={() => setIsRecording(prev => !prev)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-label-md tracking-wider transition-all active:scale-95 duration-100 cursor-pointer text-xs font-bold ${
              isRecording 
                ? 'bg-error-container text-on-error-container hover:bg-error/25 border border-error/30 shadow-[0_0_12px_rgba(239,68,68,0.2)]' 
                : 'bg-white/5 text-on-surface-variant hover:text-on-surface border border-white/5'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-full ${isRecording ? 'bg-error led-active animate-pulse' : 'bg-white/15'}`}></span>
            {isRecording ? 'REC_ACTIVE' : 'REC_STDBY'}
          </button>
        </div>
      </footer>
    </div>
  );
}

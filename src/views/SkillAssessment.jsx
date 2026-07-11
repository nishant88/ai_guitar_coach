import React, { useState } from 'react';

export default function SkillAssessment({ onCalibrate, onFinish, initialLevel }) {
  const [selectedLevel, setSelectedLevel] = useState(initialLevel || 'ADVANCED');
  const [isBriefingPlaying, setIsBriefingPlaying] = useState(false);
  const [step, setStep] = useState(2);

  const handleSelectLevel = (level) => {
    setSelectedLevel(level);
    onCalibrate(level);
  };

  const handleContinue = () => {
    if (step < 4) {
      setStep(prev => prev + 1);
    } else {
      onCalibrate(selectedLevel);
      if (onFinish) {
        onFinish();
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen pb-24 max-w-container-max mx-auto animate-fadeIn">
      {/* Onboarding Wizard Header */}
      <div className="pt-12 pb-8 grid grid-cols-1 md:grid-cols-12 gap-gutter border-b border-white/5 mb-8">
        <div className="md:col-span-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary led-active clinical-flicker"></span>
            <span className="font-mono-data text-[10px] tracking-widest text-secondary uppercase font-bold">
              CALIBRATION PROTOCOL // PHASE 0{step}
            </span>
          </div>
          <h1 className="font-headline-lg text-4xl font-extrabold text-on-surface uppercase mb-4 tracking-tight">
            Define Your <span className="text-secondary italic">Edge</span>
          </h1>
          <p className="font-body-lg text-base text-on-surface-variant max-w-2xl font-medium leading-relaxed">
            Select your current proficiency baseline. This technical assessment will calibrate your personalized learning vector across our high-performance architecture.
          </p>
        </div>
        
        {/* Onboarding Wizard steps indicator */}
        <div className="md:col-span-4 flex flex-col justify-end items-end w-full">
          <div className="w-full md:w-56 bg-white/3 border border-white/5 p-4 rounded-2xl shadow-lg backdrop-blur-md">
            <div className="flex justify-between mb-2">
              <span className="font-mono-data text-[10px] text-on-surface-variant font-bold tracking-wider">ONBOARD_STEP 0{step}/04</span>
              <span className="font-mono-data text-[10px] text-secondary font-bold">{step * 25}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 overflow-hidden rounded-full">
              <div 
                className="h-full bg-secondary progress-step-active transition-all duration-500 rounded-full" 
                style={{ width: `${step * 25}%`, boxShadow: '0 0 10px rgba(0, 245, 255, 0.5)' }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Level Selectors */}
        <div className="md:col-span-7 flex flex-col gap-4">
          
          {/* Level 1: Fundamentals */}
          <button 
            onClick={() => handleSelectLevel('BASIC')}
            className={`group w-full text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden active:scale-[0.99] cursor-pointer ${
              selectedLevel === 'BASIC'
                ? 'bg-surface-container border-secondary/50 shadow-[0_0_20px_rgba(0,245,255,0.06)]'
                : 'bg-white/3 border-white/5 hover:border-white/15'
            }`}
          >
            {selectedLevel === 'BASIC' && (
              <div className="absolute top-0 right-0 p-4 z-20">
                <span className="material-symbols-outlined text-secondary drop-shadow-[0_0_8px_rgba(0,245,255,0.4)]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
              </div>
            )}
            
            <div className="flex justify-between items-start relative z-10">
              <div>
                <span className={`font-mono-data text-[10px] font-bold tracking-wider mb-1 block ${selectedLevel === 'BASIC' ? 'text-secondary' : 'text-on-surface-variant'}`}>
                  LEVEL: 01
                </span>
                <h3 className={`font-headline-sm text-lg font-black mb-2 transition-colors ${selectedLevel === 'BASIC' ? 'text-secondary' : 'group-hover:text-secondary'}`}>
                  Fundamentals
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant max-w-md font-medium leading-relaxed">
                  Master the core logic gates, syntax architecture, and foundational protocols required for system operation.
                </p>
              </div>
              <div className={`w-12 h-12 border flex items-center justify-center rounded-xl transition-all duration-300 ${
                selectedLevel === 'BASIC' ? 'bg-secondary/10 border-secondary/35' : 'bg-white/5 border-white/5'
              }`}>
                <span className={`material-symbols-outlined text-2xl ${selectedLevel === 'BASIC' ? 'text-secondary' : 'text-on-surface-variant'}`}>
                  layers
                </span>
              </div>
            </div>
            
            <div className={`mt-6 flex gap-4 font-mono-data text-[10px] ${selectedLevel === 'BASIC' ? 'text-secondary font-bold' : 'text-on-surface-variant'}`}>
              <span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${selectedLevel === 'BASIC' ? 'bg-secondary led-active' : 'bg-white/20'}`}></span> CORE-01</span>
              <span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${selectedLevel === 'BASIC' ? 'bg-secondary led-active' : 'bg-white/20'}`}></span> SYNTAX</span>
              <span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${selectedLevel === 'BASIC' ? 'bg-secondary led-active' : 'bg-white/20'}`}></span> LOGIC</span>
            </div>
          </button>

          {/* Level 2: Advanced Edge */}
          <button 
            onClick={() => handleSelectLevel('ADVANCED')}
            className={`group w-full text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden active:scale-[0.99] cursor-pointer ${
              selectedLevel === 'ADVANCED'
                ? 'bg-surface-container border-secondary/50 shadow-[0_0_20px_rgba(0,245,255,0.06)]'
                : 'bg-white/3 border-white/5 hover:border-white/15'
            }`}
          >
            {selectedLevel === 'ADVANCED' && (
              <div className="absolute top-0 right-0 p-4 z-20">
                <span className="material-symbols-outlined text-secondary drop-shadow-[0_0_8px_rgba(0,245,255,0.4)]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
              </div>
            )}
            
            <div className="flex justify-between items-start relative z-10">
              <div>
                <span className={`font-mono-data text-[10px] font-bold tracking-wider mb-1 block ${selectedLevel === 'ADVANCED' ? 'text-secondary' : 'text-on-surface-variant'}`}>
                  LEVEL: 02
                </span>
                <h3 className={`font-headline-sm text-lg font-black mb-2 transition-colors ${selectedLevel === 'ADVANCED' ? 'text-secondary' : 'group-hover:text-secondary'}`}>
                  Advanced Edge
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant max-w-md font-medium leading-relaxed">
                  Optimize high-frequency data streams, implement multi-threaded algorithms, and manage enterprise-grade infrastructure.
                </p>
              </div>
              <div className={`w-12 h-12 border flex items-center justify-center rounded-xl transition-all duration-300 ${
                selectedLevel === 'ADVANCED' ? 'bg-secondary/10 border-secondary/35' : 'bg-white/5 border-white/5'
              }`}>
                <span className={`material-symbols-outlined text-2xl ${selectedLevel === 'ADVANCED' ? 'text-secondary' : 'text-on-surface-variant'}`}>
                  bolt
                </span>
              </div>
            </div>
            
            <div className={`mt-6 flex gap-4 font-mono-data text-[10px] ${selectedLevel === 'ADVANCED' ? 'text-secondary font-bold' : 'text-on-surface-variant'}`}>
              <span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${selectedLevel === 'ADVANCED' ? 'bg-secondary led-active' : 'bg-white/20'}`}></span> OPTIMIZE</span>
              <span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${selectedLevel === 'ADVANCED' ? 'bg-secondary led-active' : 'bg-white/20'}`}></span> THREADS</span>
              <span className="flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${selectedLevel === 'ADVANCED' ? 'bg-secondary led-active' : 'bg-white/20'}`}></span> SCALING</span>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
              <svg className="w-full h-full fill-secondary" viewBox="0 0 100 100">
                <circle cx="100" cy="100" fill="none" r="80" stroke="currentColor" strokeWidth="0.5"></circle>
                <circle cx="100" cy="100" fill="none" r="60" stroke="currentColor" strokeWidth="0.5"></circle>
                <circle cx="100" cy="100" fill="none" r="40" stroke="currentColor" strokeWidth="0.5"></circle>
              </svg>
            </div>
          </button>
        </div>

        {/* Live Skill Probe Media panel */}
        <div className="md:col-span-5">
          <div className="bg-white/3 border border-white/5 rounded-2xl overflow-hidden flex flex-col h-full shadow-2xl backdrop-blur-md">
            <div className="p-3.5 border-b border-white/5 flex justify-between items-center bg-white/2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-error clinical-flicker led-active"></span>
                <span className="font-mono-data text-[10px] text-on-surface uppercase tracking-wider font-bold">
                  Live Skill Probe
                </span>
              </div>
              <span className="font-mono-data text-[10px] text-on-surface-variant font-medium">REC 00:42.12</span>
            </div>
            
            {/* Visual Probe Display */}
            <div 
              onClick={() => setIsBriefingPlaying(prev => !prev)}
              className="relative aspect-video w-full bg-background scanline flex items-center justify-center group cursor-pointer overflow-hidden border-b border-white/5"
            >
              <div 
                className={`absolute inset-0 bg-cover bg-center grayscale transition-all duration-1000 ${
                  isBriefingPlaying ? 'scale-105 opacity-50 filter-none' : 'opacity-30 scale-100'
                }`}
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB2ZOWfveevOuzU4WujTHJskgLyIbj5AflhFe_3dXRr-NIDK8isH0bwAO1npUviM3oLcdXpFm_674-Tid3vsoq-KdUuYYasBNYs-7zrCvZ8UaWtXg5ZhyRWa0Wu4PlXtCBuxn5irN3m3cLbod3kQgrUcGTDujkacOxUKoRwyurZa_tM3nJLxN60MvIVKk5o7kmvi1IN_RckSt8naygXgyHdw2CwhK75y7N_oP6c503V39JhuXIE-C1P_A')" }}
              ></div>

              {/* Overlay elements */}
              <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none z-10">
                <div className="flex justify-between">
                  <div className="w-16 h-1 bg-white/25 rounded"></div>
                  <div className="font-mono-data text-[9px] text-secondary font-bold tracking-wider">
                    {isBriefingPlaying ? 'PROBING_HEURISTICS...' : 'PROBE_IDLE'}
                  </div>
                </div>
                
                {/* Active audio frequency waves visual simulator */}
                <div className="flex justify-between items-end">
                  <div className="flex items-end gap-1.5 h-8 opacity-75">
                    <div className="w-1 bg-secondary music-bar-anim h-[90%] rounded-full" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1 bg-secondary music-bar-anim h-[60%] rounded-full" style={{ animationDelay: '0.3s' }}></div>
                    <div className="w-1 bg-primary music-bar-anim h-[80%] rounded-full" style={{ animationDelay: '0.5s' }}></div>
                    <div className="w-1 bg-secondary music-bar-anim h-[40%] rounded-full" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <div className="w-12 h-12 border-b border-r border-white/20"></div>
                </div>
              </div>

              {/* Play icon button */}
              <button className="relative z-20 w-16 h-16 rounded-full bg-secondary text-on-primary shadow-xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center cursor-pointer">
                <span className="material-symbols-outlined text-[32px] text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {isBriefingPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>

              <div className="absolute bottom-4 left-4 right-4 h-1.5 bg-white/5 overflow-hidden rounded-full">
                <div 
                  className={`h-full bg-secondary shadow-[0_0_8px_#00f5ff] transition-all duration-300 ${
                    isBriefingPlaying ? 'w-2/3' : 'w-1/3'
                  }`}
                ></div>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <h4 className="font-headline-sm text-lg font-black text-on-surface">Skill Check Protocol</h4>
              <p className="font-body-md text-xs leading-relaxed text-on-surface-variant font-medium">
                Watch the briefing above. Identify the synchronization error in the displayed code block to confirm your <span className="text-secondary font-bold">{selectedLevel === 'ADVANCED' ? 'Advanced Edge' : 'Fundamentals'}</span> status.
              </p>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => handleSelectLevel(selectedLevel === 'ADVANCED' ? 'BASIC' : 'ADVANCED')}
                  className="flex-1 py-2.5 px-4 border border-white/10 hover:border-white/20 text-on-surface font-mono-data text-[10px] tracking-wider rounded-xl hover:bg-white/5 transition-all active:scale-95 duration-100 cursor-pointer uppercase font-bold"
                >
                  TOGGLE LEVEL
                </button>
                <button 
                  onClick={() => setIsBriefingPlaying(prev => !prev)}
                  className="flex-1 py-2.5 px-4 bg-secondary text-on-primary font-mono-data text-[10px] tracking-wider rounded-xl hover:brightness-110 shadow-lg shadow-secondary/15 transition-all active:scale-95 duration-100 cursor-pointer uppercase font-bold"
                >
                  {isBriefingPlaying ? 'Pause Probe' : 'Start Analysis'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer wizard action layout */}
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 order-2 md:order-1">
          <button 
            onClick={handleBack}
            className={`font-mono-data text-xs tracking-wider flex items-center gap-2 transition-colors font-bold ${
              step > 1 ? 'text-on-surface-variant hover:text-on-surface cursor-pointer' : 'text-on-surface-variant/40 cursor-not-allowed'
            }`}
            disabled={step === 1}
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span> BACK
          </button>
        </div>

        <div className="flex items-center gap-8 order-1 md:order-2 w-full md:w-auto justify-between md:justify-end">
          <div className="hidden md:flex flex-col items-end">
            <span className="font-mono-data text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Next Destination</span>
            <span className="font-headline-sm text-sm font-black text-on-surface">Performance Tuning</span>
          </div>
          <button 
            onClick={handleContinue}
            className="w-full md:w-auto bg-secondary text-on-primary px-12 py-4 font-mono-data text-xs tracking-widest font-black uppercase rounded-xl hover:brightness-115 active:scale-95 transition-all shadow-xl shadow-secondary/10 cursor-pointer"
          >
            {step === 4 ? 'FINISH PROTOCOL' : 'CONTINUE PROTOCOL'}
          </button>
        </div>
      </div>
    </div>
  );
}

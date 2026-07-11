import React, { useState, useEffect } from 'react';

export default function DailyRoutine({ performanceScore, precision, velocity, onSelectExercise, calibrationLevel }) {
  const [uptime, setUptime] = useState({ hours: 14, minutes: 4, seconds: 12 });
  const [activeChart, setActiveChart] = useState('HOURLY');
  const [hoveredBar, setHoveredBar] = useState(null);

  // Simulated live uptime ticking
  useEffect(() => {
    const timer = setInterval(() => {
      setUptime(prev => {
        let s = prev.seconds + 1;
        let m = prev.minutes;
        let h = prev.hours;
        if (s >= 60) {
          s = 0;
          m += 1;
        }
        if (m >= 60) {
          m = 0;
          h += 1;
        }
        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUptime = () => {
    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(uptime.hours)}:${pad(uptime.minutes)}:${pad(uptime.seconds)}`;
  };

  const queueItems = [
    {
      id: 'AX-772',
      num: '01',
      title: 'Macro Logic Optimization',
      subtitle: 'Neural Mapping // Sequence 4A',
      duration: '12:45m',
      priority: 'PRIORITY_HIGH',
      priorityClass: 'bg-tertiary-container/30 border border-tertiary/20 text-tertiary',
      tag: 'Phrygian Sweep Pattern'
    },
    {
      id: 'AX-302',
      num: '02',
      title: 'Parametric Syntax Review',
      subtitle: 'Syntax Protocol // Core Ref',
      duration: '08:20m',
      priority: 'ROUTINE',
      priorityClass: 'bg-white/5 border border-white/10 text-on-surface-variant',
      tag: 'Scale Degree Drills'
    },
    {
      id: 'AX-918',
      num: '03',
      title: 'Latency Stress Training',
      subtitle: 'Network Sim // Adaptive',
      duration: '25:00m',
      priority: 'SKILL_UP',
      priorityClass: 'bg-secondary-container/20 border border-secondary/30 text-secondary',
      tag: 'Speed & Synchronization'
    }
  ];

  // SVG parameters for progress circle
  const radius = 70;
  const circumference = 2 * Math.PI * radius; // ~439.8
  const strokeDashoffset = circumference - (performanceScore / 100) * circumference;

  // Chart data based on filter
  const chartBars = {
    HOURLY: [60, 45, 85, 70, 92, 30, 20],
    DAILY: [40, 65, 55, 80, 75, 90, 85]
  };

  const currentBars = chartBars[activeChart];

  return (
    <div className="animate-fadeIn">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <p className="font-label-md text-secondary tracking-[0.2em] mb-1 font-bold text-xs uppercase">
            OPERATIONAL DASHBOARD
          </p>
          <h2 className="font-headline-lg text-4xl font-extrabold tracking-tight text-on-surface">
            Daily Routine
          </h2>
        </div>
        <div className="flex items-center gap-2.5 font-mono-data text-xs text-on-surface-variant bg-white/5 backdrop-blur-md px-4 py-2 border border-white/5 rounded-full shadow-lg">
          <span className="w-2.5 h-2.5 rounded-full bg-secondary led-active"></span>
          <span>SYNCED: 2026.07.11 14:32:01</span>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Performance Score */}
        <section className="col-span-12 lg:col-span-4 glass-panel p-6 flex flex-col justify-between group hover:border-secondary/40 transition-all duration-300 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-9xl text-on-surface">query_stats</span>
          </div>

          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-label-md text-on-surface-variant tracking-wider uppercase mb-1 text-[11px] font-semibold">
                Performance Score
              </h3>
              <p className="font-mono-data text-secondary text-2xl font-bold drop-shadow-[0_0_8px_rgba(0,245,255,0.3)]">
                {performanceScore}%
              </p>
            </div>
            <span className="material-symbols-outlined text-secondary hover:scale-115 transition-transform duration-200">
              query_stats
            </span>
          </div>

          {/* Circular Gauges */}
          <div className="relative h-48 flex items-center justify-center mb-6">
            <div className="absolute w-36 h-36 rounded-full bg-secondary/5 blur-xl pointer-events-none group-hover:bg-secondary/10 transition-colors"></div>
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                className="text-white/5"
                cx="80"
                cy="80"
                fill="transparent"
                r={radius}
                stroke="currentColor"
                strokeWidth="6"
              />
              <circle
                className="text-secondary transition-all duration-1000 ease-out"
                cx="80"
                cy="80"
                fill="transparent"
                r={radius}
                stroke="currentColor"
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 4px rgba(0, 245, 255, 0.4))' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-headline-md text-5xl font-black text-on-surface tracking-tighter">
                {performanceScore >= 90 ? 'A+' : performanceScore >= 80 ? 'A' : 'B'}
              </span>
              <span className="font-label-md text-[10px] text-secondary font-bold uppercase tracking-wider mt-1">
                DELTA: +2.1%
              </span>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-mono-data mb-1 text-on-surface-variant">
                <span>PRECISION</span>
                <span className="text-secondary font-semibold">{precision}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-secondary rounded-full transition-all duration-1000" 
                  style={{ width: `${precision}%`, boxShadow: '0 0 8px rgba(0, 245, 255, 0.5)' }}
                ></div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-mono-data mb-1 text-on-surface-variant">
                <span>VELOCITY</span>
                <span className="text-primary font-semibold">{velocity}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-1000" 
                  style={{ width: `${velocity}%`, boxShadow: '0 0 8px rgba(129, 140, 248, 0.5)' }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Activity Chart */}
        <section className="col-span-12 lg:col-span-8 glass-panel p-6 flex flex-col hover:border-secondary/40 transition-all duration-300 rounded-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-label-md text-on-surface-variant tracking-wider uppercase text-[11px] font-semibold">
              Weekly Activity Analysis
            </h3>
            <div className="flex gap-2.5 bg-white/5 p-1 rounded-full border border-white/5">
              <button 
                onClick={() => setActiveChart('HOURLY')}
                className={`font-label-md px-4 py-1 text-xs tracking-wider rounded-full transition-all duration-300 ${
                  activeChart === 'HOURLY' 
                    ? 'text-on-primary bg-secondary shadow-md font-bold' 
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                HOURLY
              </button>
              <button 
                onClick={() => setActiveChart('DAILY')}
                className={`font-label-md px-4 py-1 text-xs tracking-wider rounded-full transition-all duration-300 ${
                  activeChart === 'DAILY' 
                    ? 'text-on-primary bg-secondary shadow-md font-bold' 
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                DAILY
              </button>
            </div>
          </div>

          {/* Bar Chart with Floating Neon Pillars */}
          <div className="flex-grow flex items-end justify-between gap-3 md:gap-5 h-64 border-b border-l border-white/5 pl-4 pb-2 relative">
            
            {/* Tooltip Overlay */}
            {hoveredBar !== null && (
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 bg-surface-container-lowest border border-white/10 px-3.5 py-1.5 rounded-lg shadow-xl font-mono-data text-xs z-30 transition-all duration-150"
                style={{ top: '-10px' }}
              >
                <span className="text-secondary font-bold">{currentBars[hoveredBar]}%</span>
                <span className="text-on-surface-variant ml-2">Load Factor</span>
              </div>
            )}

            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day, idx) => {
              const barHeight = currentBars[idx];
              const isHighlight = day === 'WED' || day === 'FRI';
              return (
                <div 
                  key={day} 
                  className="flex flex-col items-center gap-2.5 flex-1 group/bar h-full"
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <div className="relative w-full bg-white/3 h-full flex flex-col justify-end rounded-full overflow-hidden">
                    <div 
                      className={`w-full transition-all duration-1000 ease-out cursor-pointer hover:brightness-125 rounded-full ${
                        isHighlight 
                          ? 'bg-gradient-to-t from-secondary-container to-secondary shadow-[0_0_12px_rgba(0,245,255,0.4)]' 
                          : 'bg-gradient-to-t from-primary-container to-primary shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                      }`}
                      style={{ height: `${barHeight}%` }}
                    ></div>
                  </div>
                  <span className={`font-mono-data text-[10px] tracking-wider ${
                    isHighlight ? 'text-secondary font-bold' : 'text-on-surface-variant'
                  }`}>
                    {day}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Practice Queue */}
        <section className="col-span-12 md:col-span-7 lg:col-span-8 glass-panel p-0 flex flex-col overflow-hidden rounded-2xl hover:border-secondary/30 transition-colors duration-300">
          <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/3">
            <h3 className="font-label-md text-on-surface-variant tracking-wider uppercase text-[11px] font-semibold">
              Practice Queue
            </h3>
            <span className="font-mono-data text-xs text-secondary bg-secondary/10 border border-secondary/20 px-3 py-0.5 rounded-full">
              QUEUE_LENGTH: 03
            </span>
          </div>
          
          <div className="divide-y divide-white/5">
            {queueItems.map((item) => (
              <div 
                key={item.id} 
                onClick={() => onSelectExercise({
                  id: item.id,
                  title: item.tag,
                  bpm: 120
                })}
                className="flex items-center gap-4 p-5 hover:bg-white/5 transition-all duration-300 cursor-pointer group"
              >
                {/* Numeric index with glow hover */}
                <div className="w-11 h-11 bg-white/3 flex items-center justify-center font-mono-data text-secondary border border-white/5 rounded-xl group-hover:border-secondary/40 group-hover:bg-secondary/5 transition-all duration-300 shadow-inner">
                  {item.num}
                </div>
                
                <div className="flex-grow">
                  <h4 className="font-headline-sm text-base font-bold tracking-tight group-hover:text-secondary transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant font-mono-data uppercase tracking-wider opacity-85 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
                
                <div className="flex flex-col items-end gap-1.5">
                  <span className="font-mono-data text-xs text-primary font-bold">{item.duration}</span>
                  <span className={`text-[9px] font-mono-data px-2.5 py-0.5 rounded-full ${item.priorityClass}`}>
                    {item.priority}
                  </span>
                </div>

                <button className="material-symbols-outlined text-on-surface-variant opacity-40 group-hover:opacity-100 group-hover:text-secondary transition-all p-2 rounded-full hover:bg-white/5 active:scale-90">
                  play_circle
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* System Status / Atmospheric Data */}
        <section className="col-span-12 md:col-span-5 lg:col-span-4 flex flex-col gap-6">
          {/* Environment Info */}
          <div className="glass-panel p-6 hover:border-secondary/30 transition-all duration-300 rounded-2xl">
            <h3 className="font-label-md text-on-surface-variant tracking-wider uppercase mb-6 text-[11px] font-semibold">
              Atmospheric Data
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 bg-white/3 border border-white/5 rounded-xl hover:bg-white/5 transition-colors">
                <span className="text-[10px] font-mono-data text-on-surface-variant block mb-1">TEMP_CELL</span>
                <span className="text-lg font-mono-data text-primary font-bold">22.4°C</span>
              </div>
              <div className="p-3.5 bg-white/3 border border-white/5 rounded-xl hover:bg-white/5 transition-colors">
                <span className="text-[10px] font-mono-data text-on-surface-variant block mb-1">ATM_STRESS</span>
                <span className="text-lg font-mono-data text-secondary font-bold drop-shadow-[0_0_8px_rgba(0,245,255,0.2)]">LOW</span>
              </div>
              <div className="p-3.5 bg-white/3 border border-white/5 rounded-xl hover:bg-white/5 transition-colors">
                <span className="text-[10px] font-mono-data text-on-surface-variant block mb-1">COGNITIVE_O2</span>
                <span className="text-lg font-mono-data text-primary font-bold">99.1%</span>
              </div>
              <div className="p-3.5 bg-white/3 border border-white/5 rounded-xl hover:bg-white/5 transition-colors">
                <span className="text-[10px] font-mono-data text-on-surface-variant block mb-1">UPTIME_CLOCK</span>
                <span className="text-lg font-mono-data text-secondary font-bold">{formatUptime()}</span>
              </div>
            </div>
          </div>

          {/* Live Feedback Waveform */}
          <div className="glass-panel p-6 relative h-44 overflow-hidden flex flex-col justify-between rounded-2xl hover:border-secondary/30 transition-colors duration-300">
            <h3 className="font-label-md text-on-surface-variant tracking-wider uppercase relative z-10 text-[11px] font-semibold">
              Neural Stability
            </h3>
            
            {/* Smooth animated audio wave lines */}
            <div className="absolute bottom-0 left-0 w-full h-24 opacity-50 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 100">
                <path d="M0 50 Q 50 10, 100 50 T 200 50 T 300 50 T 400 50" fill="none" stroke="#00f5ff" strokeWidth="2">
                  <animate attributeName="d" dur="3s" repeatCount="indefinite" values="M0 50 Q 50 10, 100 50 T 200 50 T 300 50 T 400 50; M0 50 Q 50 90, 100 50 T 200 50 T 300 50 T 400 50; M0 50 Q 50 10, 100 50 T 200 50 T 300 50 T 400 50"></animate>
                </path>
                <path d="M0 60 Q 70 20, 140 60 T 280 60 T 400 60" fill="none" opacity="0.4" stroke="#818cf8" strokeWidth="1.5">
                  <animate attributeName="d" dur="4s" repeatCount="indefinite" values="M0 60 Q 70 20, 140 60 T 280 60 T 400 60; M0 60 Q 70 80, 140 60 T 280 60 T 400 60; M0 60 Q 70 20, 140 60 T 280 60 T 400 60"></animate>
                </path>
              </svg>
            </div>
            
            <div className="flex justify-between items-end relative z-10 font-mono-data text-[10px] text-on-surface-variant border-t border-white/5 pt-3">
              <span>SENSORS_ARMED</span>
              <span className="text-secondary font-bold">
                {calibrationLevel === 'ADVANCED' ? 'SYS_OPTIMIZED // HIGH' : 'SYS_CALIBRATED // FUNDAMENTAL'}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

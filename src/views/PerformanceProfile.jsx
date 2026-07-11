import React, { useState } from 'react';

export default function PerformanceProfile({ proficiencyIndex, precisionAccuracy, calibrationLevel, repsCompleted }) {
  const [timeframe, setTimeframe] = useState('1W');
  const [expandedSection, setExpandedSection] = useState(null);
  const [showTelemetryModal, setShowTelemetryModal] = useState(false);

  // Timeframe heights config
  const chartData = {
    '1W': [20, 25, 28, 35, 48, 55, 68, 74, 82, proficiencyIndex],
    '1M': [35, 40, 30, 45, 52, 60, 58, 65, 75, proficiencyIndex],
    '1Y': [15, 20, 35, 30, 42, 50, 60, 72, 80, proficiencyIndex]
  };

  const currentHeights = chartData[timeframe];

  const subsystemDetails = {
    latency: {
      title: 'Response Latency',
      metrics: '124ms',
      status: 'STABLE // FAST',
      statusColor: 'text-secondary-container',
      description: 'Average pick-to-signal translation timing analyzed in high-frequency nodes. System response remains well within the professional latency envelope.',
      icon: 'bolt'
    },
    logic: {
      title: 'Logical Consistency',
      metrics: '98.9%',
      status: 'OPTIMIZED',
      statusColor: 'text-secondary-container',
      description: 'Calibrated scale mapping tracking frequency interval errors. The alignment accuracy indicates strong fretboard visualization synchronization.',
      icon: 'data_thresholding'
    },
    memory: {
      title: 'Memory Retention',
      metrics: '84.2%',
      status: 'TUNING',
      statusColor: 'text-tertiary',
      description: 'Long-term motor memory profiling of exercises. System recommends repeating Phrygian patterns twice daily to lock in sweep synchronization.',
      icon: 'memory'
    }
  };

  const logs = [
    {
      time: '09:42:15 UTC',
      title: 'Completed "Advanced Neural Mapping"',
      xp: '+250 XP',
      color: 'bg-gradient-to-r from-primary to-primary-container shadow-[0_0_8px_rgba(99,102,241,0.3)]'
    },
    {
      time: 'Yesterday 22:15:00',
      title: 'Precision Threshold Surpassed',
      xp: 'NEW RECORD',
      color: 'bg-gradient-to-r from-secondary to-secondary-container shadow-[0_0_8px_rgba(0,245,255,0.3)]'
    },
    {
      time: 'Yesterday 18:04:33',
      title: 'System Calibration Session',
      xp: null,
      color: 'bg-white/30'
    }
  ];

  return (
    <div className="grid grid-cols-12 gap-6 animate-fadeIn">
      {/* Header section */}
      <div className="col-span-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <span className="font-label-md text-xs text-secondary tracking-widest uppercase mb-1 block font-bold">
            OPERATIONAL STABILITY // OPTIMIZED
          </span>
          <h2 className="font-headline-lg text-4xl font-extrabold text-on-surface">
            Performance Profile
          </h2>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2.5 bg-white/3 border border-white/5 backdrop-blur-md rounded-xl shadow-lg">
            <p className="font-label-md text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">Session Reps</p>
            <p className="font-mono-data text-secondary text-right font-black text-lg">{repsCompleted}</p>
          </div>
          <div className="px-4 py-2.5 bg-white/3 border border-white/5 backdrop-blur-md rounded-xl shadow-lg">
            <p className="font-label-md text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">Calibration</p>
            <p className="font-mono-data text-primary text-right font-black text-lg">
              {calibrationLevel === 'ADVANCED' ? 'ADV_EDGE' : 'BASIC'}
            </p>
          </div>
        </div>
      </div>

      {/* Left Column */}
      <div className="col-span-12 lg:col-span-8 space-y-6">
        
        {/* Bento Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Proficiency index */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-primary/30 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-8xl text-on-surface">monitoring</span>
            </div>
            <p className="font-label-md text-xs text-on-surface-variant mb-2 tracking-wider font-semibold">PROFICIENCY INDEX</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-lg text-5xl font-black text-primary drop-shadow-[0_0_10px_rgba(129,140,248,0.2)]">
                {proficiencyIndex}
              </span>
              <span className="font-body-md text-sm text-primary opacity-60">/ 100</span>
            </div>
            <div className="mt-4.5 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${proficiencyIndex}%`, boxShadow: '0 0 8px rgba(129, 140, 248, 0.4)' }}
              ></div>
            </div>
            <p className="mt-3.5 font-mono-data text-[11px] text-on-surface-variant flex items-center gap-1.5 opacity-85">
              <span className="material-symbols-outlined text-[15px] text-secondary">trending_up</span>
              +2.4% from last calibration
            </p>
          </div>

          {/* Accuracy index */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-secondary/30 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-8xl text-on-surface">target</span>
            </div>
            <p className="font-label-md text-xs text-on-surface-variant mb-2 tracking-wider font-semibold">PRECISION ACCURACY</p>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-lg text-5xl font-black text-secondary drop-shadow-[0_0_10px_rgba(0,245,255,0.2)]">
                {precisionAccuracy}%
              </span>
            </div>
            <div className="mt-4.5 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-secondary rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${precisionAccuracy}%`, boxShadow: '0 0 8px rgba(0, 245, 255, 0.4)' }}
              ></div>
            </div>
            <p className="mt-3.5 font-mono-data text-[11px] text-on-surface-variant flex items-center gap-1.5 opacity-85">
              <span className="material-symbols-outlined text-[15px] text-primary">check_circle</span>
              Target metrics locked
            </p>
          </div>
        </div>

        {/* Skill Progression Spline Wave Area Chart */}
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-sm text-lg font-black text-on-surface">Skill Progression Matrix</h3>
            <div className="flex gap-2 bg-white/5 p-1 rounded-full border border-white/5">
              {['1W', '1M', '1Y'].map(t => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`px-4 py-1 text-xs rounded-full font-bold tracking-wider transition-all duration-300 ${
                    timeframe === t 
                      ? 'bg-primary text-on-primary shadow-md' 
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          
          {/* Chart Display using premium heights */}
          <div className="h-64 w-full relative flex items-end justify-between gap-2.5 group/chart pb-2">
            <div className="absolute inset-0 border-b border-l border-white/5 opacity-40 pointer-events-none"></div>
            
            {/* Ambient chart mesh glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/3 to-transparent pointer-events-none z-0 rounded-b-xl"></div>
            
            {currentHeights.map((hVal, idx) => (
              <div key={idx} className="flex-1 flex flex-col justify-end items-center group/bar cursor-pointer z-10 relative h-full">
                <div 
                  className="w-full bg-gradient-to-t from-primary/10 to-primary rounded-t-lg transition-all duration-1000 ease-out hover:brightness-110 shadow-[0_0_10px_rgba(99,102,241,0.2)]"
                  style={{ height: `${hVal}%` }}
                  title={`Unit ${idx + 1}: ${hVal}%`}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 font-mono-data text-on-surface-variant text-[10px] tracking-wider uppercase">
            <span>T-10 UNITS</span>
            <span>T-05 UNITS</span>
            <span className="text-secondary font-bold">CURRENT_NODE</span>
          </div>
        </div>

        {/* Sub-system details with accordions */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/5 bg-white/3">
            <h3 className="font-headline-sm text-lg font-black text-on-surface">Sub-System Analysis</h3>
          </div>
          <div className="divide-y divide-white/5">
            {Object.entries(subsystemDetails).map(([key, details]) => {
              const isExpanded = expandedSection === key;
              return (
                <div key={key} className="transition-all duration-300">
                  <div 
                    onClick={() => setExpandedSection(isExpanded ? null : key)}
                    className="px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-secondary text-2xl">{details.icon}</span>
                      <div>
                        <p className="font-body-lg text-base font-bold text-on-surface">{details.title}</p>
                        <p className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">{details.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-mono-data font-black text-secondary text-base">{details.metrics}</p>
                      </div>
                      <span className={`material-symbols-outlined text-on-surface-variant transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-secondary' : 'rotate-0'
                      }`}>
                        keyboard_arrow_down
                      </span>
                    </div>
                  </div>
                  
                  {/* Accordion content */}
                  <div className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'max-h-32 border-t border-white/3 bg-white/1' : 'max-h-0'
                  }`}>
                    <p className="px-6 py-4 text-xs leading-relaxed text-on-surface-variant font-medium">
                      {details.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column sidebar */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        {/* AI Insight details */}
        <div className="border border-secondary/30 rounded-2xl p-6 bg-secondary/3 relative overflow-hidden shadow-lg shadow-secondary/2">
          {/* Ambient card node */}
          <div className="absolute top-0 right-0 p-3">
            <span className="flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary led-active"></span>
            </span>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
            <h4 className="font-headline-sm text-lg font-black text-secondary">AI Insights</h4>
          </div>
          <p className="font-body-md text-sm text-on-surface mb-4 leading-relaxed font-medium">
            Your <span className="text-secondary font-bold">Logical Consistency</span> has increased by 4.2% in the last 48 hours. However, response latency in high-density nodes suggests a bottleneck in rapid context switching.
          </p>
          <div className="bg-background/80 border border-white/5 p-4 rounded-xl backdrop-blur-md">
            <p className="font-label-md text-[10px] text-secondary font-bold tracking-widest mb-1.5 uppercase">RECOMMENDED FOCUS</p>
            <p className="font-body-md text-xs italic text-on-surface-variant font-medium">
              "Initiate multi-threaded logic drills to decrease context-switching overhead."
            </p>
          </div>
        </div>

        {/* Level Milestone levels list */}
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="font-headline-sm text-lg font-black text-on-surface mb-6">Milestone Progress</h3>
          <div className="space-y-6">
            <div className="group">
              <div className="flex justify-between items-end mb-2">
                <p className="font-label-md text-xs text-on-surface font-semibold tracking-wider">CORE STABILITY</p>
                <p className="font-mono-data text-xs text-primary font-bold">LVL 48</p>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-container to-primary rounded-full w-[72%] transition-all duration-1000 group-hover:brightness-110"
                  style={{ boxShadow: '0 0 8px rgba(99, 102, 241, 0.4)' }}
                ></div>
              </div>
            </div>
            
            <div className="group">
              <div className="flex justify-between items-end mb-2">
                <p className="font-label-md text-xs text-on-surface font-semibold tracking-wider">SYNAPTIC SPEED</p>
                <p className="font-mono-data text-xs text-secondary font-bold">LVL 32</p>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-secondary-container to-secondary rounded-full w-[45%] transition-all duration-1000 group-hover:brightness-110"
                  style={{ boxShadow: '0 0 8px rgba(0, 245, 255, 0.4)' }}
                ></div>
              </div>
            </div>

            <div className="group">
              <div className="flex justify-between items-end mb-2">
                <p className="font-label-md text-xs text-on-surface font-semibold tracking-wider">PATTERN RECOGNITION</p>
                <p className="font-mono-data text-xs text-tertiary font-bold">LVL 19</p>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-tertiary-container to-tertiary rounded-full w-[19%] transition-all duration-1000 group-hover:brightness-110"
                  style={{ boxShadow: '0 0 8px rgba(253, 164, 175, 0.4)' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Log list details */}
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="font-headline-sm text-lg font-black text-on-surface mb-4">Activity Log</h3>
          <div className="space-y-5">
            {logs.map((log, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${log.color}`}></div>
                  {idx < logs.length - 1 && <div className="w-px h-full bg-white/10 mt-1.5"></div>}
                </div>
                <div>
                  <p className="font-mono-data text-[10px] text-on-surface-variant font-bold">{log.time}</p>
                  <p className="font-body-md text-xs text-on-surface font-semibold mt-0.5">{log.title}</p>
                  {log.xp && <p className="font-mono-data text-[10px] text-secondary mt-1 font-bold">{log.xp}</p>}
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setShowTelemetryModal(true)}
            className="w-full mt-6 py-2.5 border border-white/10 hover:border-white/20 rounded-xl font-mono-data text-xs text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all text-center cursor-pointer"
          >
            VIEW FULL TELEMETRY
          </button>
        </div>
      </div>

      {/* Dynamic Telemetry Log Modal */}
      {showTelemetryModal && (
        <div className="fixed inset-0 bg-background/90 backdrop-blur-xl flex items-center justify-center z-50 p-6 animate-fadeIn">
          <div className="max-w-2xl w-full glass-panel-heavy rounded-2xl flex flex-col max-h-[85vh] overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/2">
              <div>
                <span className="font-mono-data text-[10px] text-secondary font-bold tracking-widest block mb-0.5">SYS_TELEMETRY // LOG_STREAM</span>
                <h3 className="font-headline-sm text-lg font-black text-on-surface">Telemetry Output Stream</h3>
              </div>
              <button 
                onClick={() => setShowTelemetryModal(false)}
                className="w-8 h-8 rounded-full border border-white/10 hover:bg-white/5 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>

            {/* Modal logs content */}
            <div className="flex-1 overflow-y-auto p-6 font-mono-data text-xs text-on-surface-variant space-y-4">
              <div className="p-4 bg-background/50 border border-white/3 rounded-xl">
                <span className="text-secondary font-bold">[SYS_INFO] </span>
                Initializing telemetry node mapping. CPU affinity set to cores 0-3. Heap size: 512MB.
              </div>
              <div className="p-4 bg-background/50 border border-white/3 rounded-xl">
                <span className="text-primary font-bold">[BUFFER] </span>
                Metronome audio context sampleRate: 48000Hz. Latency: 4.12ms. Channel buffers allocated.
              </div>
              <div className="p-4 bg-background/50 border border-white/3 rounded-xl">
                <span className="text-secondary font-bold">[MUTEX_LOCK] </span>
                Fretboard note parser timing synchronized. Accuracy threshold set to 92.0%.
              </div>
              <div className="p-4 bg-background/50 border border-white/3 rounded-xl">
                <span className="text-tertiary font-bold">[METRICS] </span>
                Average sweep consistency: 94.2%. Max speed: 12.4 notes/sec. Sync index: stable.
              </div>
              <div className="p-4 bg-background/50 border border-white/3 rounded-xl">
                <span className="text-error font-bold">[ALERT] </span>
                Jitter peak of 12ms detected during string crossing sweep at 18:04:33. Synchrony recovered.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/5 bg-white/2 flex justify-between items-center">
              <span className="font-mono-data text-[10px] text-on-surface-variant">TOTAL_ENTRIES // 05</span>
              <button 
                onClick={() => setShowTelemetryModal(false)}
                className="px-6 py-2.5 bg-secondary text-on-primary font-mono-data text-xs tracking-wider rounded-xl hover:brightness-110 shadow-lg shadow-secondary/15 transition-all active:scale-95 cursor-pointer uppercase font-bold"
              >
                Close Output
              </button>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';

export default function Navigation({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'skills', label: 'Skills', icon: 'fitness_center' },
    { id: 'practice', label: 'Practice', icon: 'metro' },
    { id: 'profile', label: 'Profile', icon: 'person' }
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 max-w-lg w-[calc(100%-3rem)] md:w-auto md:min-w-[420px] flex justify-between items-center py-2.5 px-6 glass-pill rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/8 z-50 transition-all duration-300 hover:border-white/12">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 active:scale-95 py-1 px-4 rounded-full ${
              isActive 
                ? 'text-secondary-container font-semibold drop-shadow-[0_0_8px_rgba(0,245,255,0.4)]' 
                : 'text-on-surface-variant opacity-60 hover:opacity-100 hover:text-secondary-fixed-dim'
            }`}
          >
            <span 
              className="material-symbols-outlined select-none text-2xl transition-transform duration-300"
              style={{ 
                fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
                transform: isActive ? 'scale(1.1)' : 'scale(1.0)'
              }}
            >
              {tab.icon}
            </span>
            <span className="font-label-md text-[10px] tracking-wider uppercase mt-0.5 font-medium">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

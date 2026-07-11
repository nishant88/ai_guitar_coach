import React, { useState } from 'react';

export default function Header({ activeTab, onTabChange, completedReps, calibrationLevel }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'Calibration Requested',
      desc: 'Baseline review suggested to stabilize logical mapping protocols.',
      time: '2m ago',
      unread: true,
      action: 'skills'
    },
    {
      id: 2,
      title: 'Precision Milestone',
      desc: 'System locked 98.4% sweep precision. New telemetry benchmark set.',
      time: '1h ago',
      unread: false,
      action: 'profile'
    },
    {
      id: 3,
      title: 'Metronome Config Sync',
      desc: 'Pulse generator calibrated successfully with Web Audio synth.',
      time: '2h ago',
      unread: false,
      action: 'practice'
    }
  ];

  const handleNotificationClick = (action) => {
    setShowNotifications(false);
    onTabChange(action);
  };

  return (
    <header className="w-full top-0 sticky z-50 bg-background/60 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 shadow-[0_4px_30px_rgba(0,0,0,0.1)] relative">
      <div className="flex items-center gap-4">
        <h1 
          className="font-headline-md text-headline-md tracking-widest text-secondary-container font-extrabold cursor-pointer hover:brightness-110 active:scale-95 transition-all drop-shadow-[0_0_10px_rgba(0,245,255,0.2)] font-sans"
          onClick={() => onTabChange('home')}
        >
          AXON.CORE
        </h1>
        <div className="h-4 w-[1px] bg-white/10 hidden md:block"></div>
        <span className="text-on-surface-variant font-mono-data text-[10px] hidden md:block tracking-widest uppercase opacity-75">
          SYS_STATUS // ACTIVE // V2.6
        </span>
      </div>

      <div className="flex items-center gap-6">
        {/* Session telemetry chip */}
        <div className="hidden md:flex items-center gap-4 text-[10px] font-mono-data text-on-surface-variant bg-white/3 border border-white/5 py-1 px-3.5 rounded-full">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary led-active"></span>
            <span>REPS: {completedReps}</span>
          </div>
          <div className="h-2.5 w-[1px] bg-white/10"></div>
          <div>CORE: {calibrationLevel === 'ADVANCED' ? 'ADV_EDGE' : 'BASIC'}</div>
        </div>

        {/* Notifications Trigger */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`material-symbols-outlined transition-all p-2 rounded-full active:scale-95 duration-100 cursor-pointer relative ${
              showNotifications ? 'text-secondary bg-white/5' : 'text-on-surface-variant hover:text-on-surface hover:bg-white/3'
            }`}
            title="Notifications"
          >
            notifications
            {notifications.some(n => n.unread) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error led-active animate-pulse"></span>
            )}
          </button>

          {/* Glowing Translucent Notifications Drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 glass-panel-heavy p-4 rounded-2xl z-[999] shadow-2xl animate-fadeIn border border-white/10 flex flex-col gap-3">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="font-mono-data text-[10px] text-secondary font-bold tracking-widest">ALERTS_LOG // UNREAD</span>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="text-[10px] font-mono-data text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  DISMISS
                </button>
              </div>

              <div className="flex flex-col gap-3.5 max-h-80 overflow-y-auto pr-1">
                {notifications.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => handleNotificationClick(item.action)}
                    className="flex flex-col gap-1 p-2.5 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5 group"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="text-xs font-bold text-on-surface group-hover:text-secondary transition-colors">
                        {item.title}
                      </h4>
                      <span className="font-mono-data text-[9px] text-on-surface-variant shrink-0">{item.time}</span>
                    </div>
                    <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                      {item.desc}
                    </p>
                    {item.unread && (
                      <span className="text-[9px] font-mono-data text-error font-bold flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-error led-active"></span> ACTIONABLE REQUIRED
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile indicator */}
        <div 
          onClick={() => onTabChange('profile')}
          className="flex items-center gap-2.5 cursor-pointer group"
          title="View Profile"
        >
          <span className="font-mono-data text-[11px] text-on-surface-variant group-hover:text-secondary-fixed transition-colors">
            USER_0492
          </span>
          <div className="w-8.5 h-8.5 rounded-full ring-2 ring-white/10 group-hover:ring-secondary/50 flex items-center justify-center overflow-hidden transition-all duration-300">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
              alt="User Profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ58N3OtVO8eDhVRqQ9wmU3TYzvPA9AqS6_wBkNOhIs8uR2LBlfm8L8o8N0lOua19Go-2Rbl7EkYkUlqI2hy8lLsy9NSOXI9Hj2OdYUs3lWwzWiUL7qWjvMRFOQCf0ERm0gnk_IDXaAeZc0yz-6AF3i8VEqC-X8npwUnQPfa17TPmgdGIZBwseC8wsLgM0BhxrPBcz8mPftdBvXnjVcvyXXr3Jd9S6sqALk_N8IbnpJqi8hISUgqFwaw"
            />
          </div>
        </div>

        <button 
          onClick={() => onTabChange('skills')}
          className="material-symbols-outlined text-secondary hover:bg-white/5 transition-all p-2 rounded-full active:scale-95 duration-100 cursor-pointer"
          title="Calibration Settings"
        >
          settings
        </button>
      </div>
    </header>
  );
}

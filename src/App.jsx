import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import DailyRoutine from './views/DailyRoutine';
import ActivePractice from './views/ActivePractice';
import PerformanceProfile from './views/PerformanceProfile';
import SkillAssessment from './views/SkillAssessment';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [calibrationLevel, setCalibrationLevel] = useState('ADVANCED');
  const [repsCompleted, setRepsCompleted] = useState(14);
  const [selectedExercise, setSelectedExercise] = useState({
    id: 'AX-772',
    title: 'Phrygian Sweep Pattern',
    bpm: 120
  });

  // Calculate dynamic metrics based on calibration level
  const isAdvanced = calibrationLevel === 'ADVANCED';
  const performanceScore = isAdvanced ? 94.2 : 68.5;
  const precision = isAdvanced ? 98.0 : 72.0;
  const velocity = isAdvanced ? 89.4 : 65.0;

  // Handle selecting an exercise from the DailyRoutine queue
  const handleSelectExercise = (exercise) => {
    setSelectedExercise(exercise);
    setActiveTab('practice');
  };

  // Handle calibration level update from SkillAssessment
  const handleCalibrate = (level) => {
    setCalibrationLevel(level);
  };

  // Render the current active view component
  const renderView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <DailyRoutine
            performanceScore={performanceScore}
            precision={precision}
            velocity={velocity}
            calibrationLevel={calibrationLevel}
            onSelectExercise={handleSelectExercise}
          />
        );
      case 'skills':
        return (
          <SkillAssessment
            initialLevel={calibrationLevel}
            onCalibrate={handleCalibrate}
            onFinish={() => setActiveTab('home')}
          />
        );
      case 'practice':
        return (
          <ActivePractice
            exercise={selectedExercise}
            onCompleteRep={(count) => setRepsCompleted(count)}
          />
        );
      case 'profile':
        return (
          <PerformanceProfile
            proficiencyIndex={performanceScore}
            precisionAccuracy={precision}
            calibrationLevel={calibrationLevel}
            repsCompleted={repsCompleted}
          />
        );
      default:
        return (
          <DailyRoutine
            performanceScore={performanceScore}
            precision={precision}
            velocity={velocity}
            calibrationLevel={calibrationLevel}
            onSelectExercise={handleSelectExercise}
          />
        );
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen pb-32 overflow-x-hidden technical-grid relative">
      {/* Background Mesh Gradients */}
      <div className="absolute top-[15%] left-[5%] w-[45vw] h-[45vw] rounded-full ambient-glow-1 pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] rounded-full ambient-glow-2 pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Shared Header */}
        <Header
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
          completedReps={repsCompleted}
          calibrationLevel={calibrationLevel}
        />

        {/* Main Content Area */}
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 w-full flex-grow">
          {renderView()}
        </main>

        {/* Navigation Bars */}
        <Navigation
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
        />
      </div>

      {/* Ambient scanning line visual overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015] z-[9999] scanline"></div>
    </div>
  );
}

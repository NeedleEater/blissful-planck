import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import FamilyGlobe from './components/FamilyGlobe';
import PassportCard from './components/PassportCard';
import { Compass, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedFamily, setSelectedFamily] = useState(null);

  const handleSelectFamily = (family) => {
    setSelectedFamily(family);
  };

  const handleResetView = () => {
    setSelectedFamily(null);
  };

  return (
    <div className="app-container">
      {/* 3D Interactive Globe */}
      <FamilyGlobe 
        selectedFamily={selectedFamily} 
        onSelectFamily={handleSelectFamily} 
      />

      {/* Playful Control overlay */}
      <div className="controls-overlay">
        <button 
          className="round-button" 
          onClick={handleResetView} 
          title="Reset Earth View"
          aria-label="Reset view"
        >
          <Compass size={24} />
        </button>
      </div>

      {/* Sidebar with Family Roster */}
      <Sidebar 
        selectedFamily={selectedFamily} 
        onSelectFamily={handleSelectFamily} 
        onResetView={handleResetView} 
      />

      {/* Details Display Panel */}
      {selectedFamily ? (
        <PassportCard 
          family={selectedFamily} 
          onClose={handleResetView} 
        />
      ) : (
        /* Welcome card for children */
        <div className="welcome-card glass-panel">
          <h2 className="welcome-title">
            Hey Explorer! <Sparkles size={20} className="text-amber-500 fill-amber-500" />
          </h2>
          <p className="welcome-text">
            Welcome to our Family Globe! Click on any family in the list to fly across the world and visit them! 🚀
          </p>
          <div className="instruction-steps">
            <div className="instruction-step">
              <span className="step-num">1</span>
              <span>Select a family on the left side menu 👈</span>
            </div>
            <div className="instruction-step">
              <span className="step-num">2</span>
              <span>Watch the earth spin and zoom in! 🌍</span>
            </div>
            <div className="instruction-step">
              <span className="step-num">3</span>
              <span>Discover fun facts and send a magical hello! 🎉</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

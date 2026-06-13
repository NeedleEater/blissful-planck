import React from 'react';
import { Compass, MapPin, Navigation, Sparkles, Heart } from 'lucide-react';
import { familiesData } from '../data/families';

export default function Sidebar({ selectedFamily, onSelectFamily, onResetView }) {
  return (
    <aside className="sidebar glass-panel">
      {/* Playful Header */}
      <div className="sidebar-header">
        <h1 className="sidebar-title">
          Family Globe <Sparkles className="text-amber-400 fill-amber-400 animate-pulse" size={24} />
        </h1>
        <p className="sidebar-subtitle">Discover where our family lives! 🏡</p>
      </div>

      {/* Playful Family Cards List */}
      <div className="family-list-container">
        {familiesData.map(family => {
          const isActive = selectedFamily?.id === family.id;
          return (
            <div
              key={family.id}
              className={`family-card ${isActive ? 'active' : ''}`}
              onClick={() => onSelectFamily(family)}
            >
              <div className="family-card-header">
                <span className="family-emoji" style={{ border: `2px solid ${family.color}` }}>
                  {family.emoji}
                </span>
                <div className="family-info">
                  <h3 className="family-name">{family.familyName}</h3>
                  <div className="family-location">
                    <MapPin size={12} color={family.color} />
                    <span>{family.location}</span>
                  </div>
                </div>
              </div>

              {/* Roster & Fly button inside the card for quick access */}
              <div className={isActive ? 'family-details-expanded' : 'family-details-collapsed'}>
                <div className="members-badges">
                  {family.members.map(member => (
                    <span key={member} className="member-badge">
                      👤 {member}
                    </span>
                  ))}
                </div>
                <button 
                  className="fly-button"
                  style={{ background: family.color }}
                  onClick={(e) => {
                    e.stopPropagation(); // Avoid double click triggers
                    onSelectFamily(family);
                  }}
                >
                  <Navigation size={14} className="fill-white" />
                  Fly to {family.familyName}! 🚀
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reset view button inside sidebar */}
      {selectedFamily && (
        <div style={{ padding: '0 16px 12px' }}>
          <button 
            className="fly-button" 
            style={{ 
              background: '#ef4444', 
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)' 
            }}
            onClick={onResetView}
          >
            <Compass size={14} />
            Zoom Out / View Earth 🌏
          </button>
        </div>
      )}

      {/* Footer (strictly adhering to user request) */}
      <footer className="sidebar-footer">
        <p>Copyright Spencer Lowe, made for family. ❤️</p>
      </footer>
    </aside>
  );
}

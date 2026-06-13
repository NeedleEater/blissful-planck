import React, { useState, useEffect } from 'react';
import { Sparkles, MapPin, X, Info, Heart, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

// Cute helper to assign child-friendly animal and character avatars
function getMemberEmoji(name) {
  const emojiMap = {
    // Lowe
    "Spencer": "🐻 (Papa Bear)",
    "Amanda": "🦊 (Mama Fox)",
    "Thomas": "🦁 (Little Lion)",
    "Collin": "🐼 (Playful Panda)",
    // Hopkins
    "Grandpa": "👴 (Grandpa)",
    "Grandma": "👵 (Grandma)",
    // Cheyney
    "Stephen": "🐨 (Stephen)",
    "Rena": "🦄 (Rena)",
    "Leo": "🐯 (Leo)",
    "Mira": "🐰 (Mira)",
    // Ray
    "Josh": "🐸 (Josh)",
    "Elisha": "🐱 (Elisha)",
    "Logan": "🐶 (Logan)",
    "Charles": "🦁 (Charles)",
    "Hazel": "🐹 (Hazel)",
    // Jordan Hopkins
    "Jordan": "🦖 (Jordan)"
  };
  
  // Extract name text, return matching emoji or a generic child animal
  const cleanName = name.trim();
  return emojiMap[cleanName] || "🐹";
}

export default function PassportCard({ family, onClose }) {
  const [helloCount, setHelloCount] = useState(0);
  const [greeting, setGreeting] = useState('');

  // Reset greeting when selected family changes
  useEffect(() => {
    setGreeting('');
    setHelloCount(0);
  }, [family]);

  const handleSayHello = () => {
    // 1. Trigger bouncy confetti explosion
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff6b6b', '#4dadf7', '#51cf66', '#fcc419', '#e64980', '#aa3bff']
    });

    // 2. Play a side effect celebration
    setHelloCount(prev => prev + 1);

    // 3. Custom cute greeting messages for children
    const greetings = [
      `You sent a big warm hug to the ${family.familyName}! 🤗`,
      `Whoosh! A paper airplane of love landed in ${family.location}! ✈️❤️`,
      `Confetti sparkles have been blown to ${family.familyName}! ✨`,
      `You sent a giant wave to the kids in ${family.location}! 👋🎈`,
      `Ding-dong! Magical hello package delivered! 🎁🍬`
    ];
    
    // Choose a random greeting
    const randomIdx = Math.floor(Math.random() * greetings.length);
    setGreeting(greetings[randomIdx]);

    // Clear greeting after 4.5 seconds
    setTimeout(() => {
      setGreeting('');
    }, 4500);
  };

  return (
    <div className="passport-card glass-panel">
      {/* Playful Header simulating a Travel Postcard */}
      <div className="passport-header">
        <button className="passport-close" onClick={onClose} aria-label="Close card">
          <X size={16} />
        </button>
        <div className="passport-stamp">
          {family.id === 'cheyney' ? 'GUAM 🏝️' : family.location.split(',')[1]?.trim().toUpperCase() + ' 🧭'}
        </div>
        <div className="passport-header-content">
          <h2 className="passport-title">{family.familyName}</h2>
          <p className="passport-loc">
            <MapPin size={14} className="fill-white/30" />
            {family.location}
          </p>
        </div>
      </div>

      {/* Main Info Passport Body */}
      <div className="passport-body">
        {/* Family Bio */}
        <div>
          <h4 className="section-title">
            <Heart size={14} className="fill-pink-500 text-pink-500" />
            Meet the Family!
          </h4>
          <p className="synopsis-text" style={{ borderLeftColor: family.color }}>
            {family.description}
          </p>
        </div>

        {/* City Synopsis for Kids */}
        <div>
          <h4 className="section-title">
            <Info size={14} />
            About the City
          </h4>
          <p className="synopsis-text" style={{ borderLeftColor: '#fcc419', background: '#fffef0' }}>
            {family.synopsis}
          </p>
        </div>

        {/* Local Favorites */}
        <div>
          <h4 className="section-title">
            <Sparkles size={14} className="text-amber-500" />
            Local Favorites (What We Love!)
          </h4>
          <div className="favorites-list">
            {family.favorites.map((fav, index) => (
              <div key={index} className="favorite-item">
                <span className="favorite-icon">{fav.icon}</span>
                <span>{fav.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Street Map (Zoom-in capability!) */}
        <div>
          <h4 className="section-title">
            🗺️ Explore the Neighborhood!
          </h4>
          <div style={{ position: 'relative', width: '100%', height: '200px', borderRadius: '16px', overflow: 'hidden', border: `2px solid ${family.color}33` }}>
            <iframe
              title={`${family.familyName} Neighborhood Map`}
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight="0"
              marginWidth="0"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${family.lng - 0.015}%2C${family.lat - 0.01}%2C${family.lng + 0.015}%2C${family.lat + 0.01}&layer=mapnik&marker=${family.lat}%2C${family.lng}`}
              style={{ border: 0 }}
            ></iframe>
          </div>
          <p style={{ fontSize: '11px', color: '#6b7280', marginTop: '6px', textAlign: 'center' }}>
            💡 Scroll/pinch to zoom in/out, drag with two fingers to move!
          </p>
        </div>

        {/* Who Lives Here Section */}
        <div>
          <h4 className="section-title">
            👥 Family Members ({family.members.length})
          </h4>
          <div className="roster-grid">
            {family.members.map(member => {
              const avatarInfo = getMemberEmoji(member);
              const [emoji, label] = avatarInfo.split(' ');
              return (
                <div key={member} className="roster-member-card" style={{ background: `${family.color}0c`, borderColor: `${family.color}33` }}>
                  <span className="roster-avatar">{emoji}</span>
                  <span className="roster-name">{member}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Say Hello Interactive Confetti Button */}
        <button className="action-hello-btn" onClick={handleSayHello}>
          <Gift size={18} />
          Say Hello! 🎉
        </button>

        {/* Magical Greeting Notification Bubble */}
        {greeting && (
          <div 
            className="synopsis-text" 
            style={{ 
              backgroundColor: '#ecfdf5', 
              borderColor: '#10b981', 
              color: '#065f46',
              fontWeight: 600,
              textAlign: 'center',
              animation: 'bounce 0.5s ease'
            }}
          >
            {greeting} {helloCount > 1 && `(x${helloCount})`}
          </div>
        )}
      </div>
    </div>
  );
}

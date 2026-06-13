import React, { useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';
import { familiesData } from '../data/families';

export default function FamilyGlobe({ selectedFamily, onSelectFamily }) {
  const globeRef = useRef();

  // Draw cute animated connection arcs from Spencer (Elk Ridge, Utah) to other family locations
  const loweFamily = familiesData.find(f => f.id === 'lowe');
  const arcs = familiesData
    .filter(f => f.id !== 'lowe')
    .map(f => ({
      startLat: loweFamily.lat,
      startLng: loweFamily.lng,
      endLat: f.lat,
      endLng: f.lng,
      color: ['#ff6b6b', f.color]
    }));

  useEffect(() => {
    if (!globeRef.current) return;

    // Configure camera controls
    const controls = globeRef.current.controls();
    controls.enableZoom = true;
    controls.autoRotateSpeed = 0.5;

    // Adjust controls settings for smoother interaction
    controls.minDistance = 115; // Max zoom-in (allows getting much closer to the surface!)
    controls.maxDistance = 600; // Max zoom-out

    if (selectedFamily) {
      // Stop rotating and fly directly to the relative
      controls.autoRotate = false;
      globeRef.current.pointOfView(
        {
          lat: selectedFamily.lat,
          lng: selectedFamily.lng,
          altitude: 0.25 // Much closer overhead view!
        },
        2000 // duration in ms
      );
    } else {
      // Auto rotate when showing the whole world
      controls.autoRotate = true;
      globeRef.current.pointOfView(
        {
          lat: 25,
          lng: -95,
          altitude: 2.1 // Far away showing North America and Guam
        },
        1500
      );
    }
  }, [selectedFamily]);

  // Adjust size on window resize
  const [dimensions, setDimensions] = React.useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Use a nice daylight earth image. Since we set a transparent background,
  // the globe sits beautifully on top of the CSS linear gradient background.
  return (
    <div className="globe-container">
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        
        // Custom markers
        htmlElementsData={familiesData}
        htmlLat={d => d.lat}
        htmlLng={d => d.lng}
        htmlElement={d => {
          const el = document.createElement('div');
          el.className = `custom-marker ${selectedFamily?.id === d.id ? 'active-marker' : ''}`;
          el.innerHTML = `
            <div class="marker-pin" style="background-color: ${d.color}; border-color: ${selectedFamily?.id === d.id ? '#ffffff' : 'rgba(255,255,255,0.7)'}; box-shadow: 0 0 15px ${d.color};">
              ${d.emoji}
            </div>
            <div class="marker-label">${d.familyName}</div>
          `;
          el.onclick = (e) => {
            e.stopPropagation();
            onSelectFamily(d);
          };
          return el;
        }}

        // Connection Arcs
        arcsData={arcs}
        arcStartLat={d => d.startLat}
        arcStartLng={d => d.startLng}
        arcEndLat={d => d.endLat}
        arcEndLng={d => d.endLng}
        arcColor={d => d.color}
        arcDashLength={0.4}
        arcDashGap={0.05}
        arcDashAnimateTime={2000}
        arcStroke={1.8}
        
        // Disable default hover and click on polygon overlays since we use custom markers
        pointerEventsFilter={(el, event) => {
          // Only capture click events on elements or control triggers
          return el.classList && el.classList.contains('custom-marker');
        }}
      />
    </div>
  );
}

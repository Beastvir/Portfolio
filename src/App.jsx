import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import PillNav from './components/PillNav';
import HeroSection from './components/HeroSection';
import TiltedCard from './components/TiltedCard';
import DotGrid from './components/DotGrid';
import MagicBento from './components/MagicBento';
import './App.css';

function App() {
  const [navVisible, setNavVisible] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);
  const [isSecondSection, setIsSecondSection] = useState(false);

  useEffect(() => {
    const handleProgress = (e) => {
      const p = e.detail;
      if (p >= 0.95 || window.scrollY > window.innerHeight * 2.5) {
        setNavVisible(true);
      } else {
        setNavVisible(false);
      }
    };
    
    // Fallback for global scrolling past the hero without progress updates
    const handleGlobalScroll = () => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      
      if (scrollY >= windowH * 2.5) {
        setNavVisible(true);
      }
    };
    
    window.addEventListener('scrollProgress', handleProgress);
    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
    
    handleGlobalScroll();

    return () => {
      window.removeEventListener('scrollProgress', handleProgress);
      window.removeEventListener('scroll', handleGlobalScroll);
    };
  }, []);

  return (
    <BrowserRouter>
      <div 
        style={{
          opacity: navVisible ? 1 : 0,
          transform: navVisible ? 'translateY(0)' : 'translateY(-20px)',
          pointerEvents: navVisible ? 'auto' : 'none',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
          position: 'fixed',
          top: 0, left: 0, width: '100%', zIndex: 999
        }}
      >
        <PillNav
          logo="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
          logoAlt="Vir Logo"
          items={[
            { label: 'HOME', href: '/' },
            { label: 'ABOUT', href: '/about' },
            { label: 'CONTACT', href: '/contact' }
          ]}
          activeHref="/"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="#000000"
          pillColor="#f0f0f0"
          hoveredPillTextColor="#ffffff"
          pillTextColor="#000000"
          theme="light"
          initialLoadAnimation={false}
        />
      </div>
      <main style={{ position: 'relative' }}>
        <HeroSection />

        {/* Second Page / Grid Background Section */}
        <section style={{
          position: 'relative',
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: '#010005', // Match a dark tone for DotGrid
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* Background */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1, overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <DotGrid
                dotSize={5}
                gap={15}
                baseColor="#271E37"
                activeColor="#5227FF"
                proximity={120}
                shockRadius={250}
                shockStrength={5}
                resistance={750}
                returnDuration={1.5}
              />
            </div>
          </div>
          {/* Foreground Overlay Content */}
          <div style={{
            position: 'absolute',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            padding: '2rem'
          }}>
            <div className="card-grid" style={{ pointerEvents: 'auto', width: '100%', margin: '0 auto' }}>
              <MagicBento 
                label="01" 
                title="Builder & Thinker" 
                description="Combining engineering foundations with creative thinking."
                glowColor="132, 0, 255"
              />
              <MagicBento 
                label="02" 
                title="AI & Data" 
                description="Experimenting with AI apps and building data-driven systems."
                glowColor="0, 150, 255"
              />
              <MagicBento 
                label="03" 
                title="Modern Web" 
                description="React, UI architecture and immersive digital experiences."
                glowColor="255, 0, 100"
              />
              
              <MagicBento 
                label="04" 
                title="Problem Solving" 
                description="Data Structures & Algorithms."
                glowColor="100, 255, 0"
              />

              {/* 5th element is exactly in the center of the 3x3 grid */}
              <div className="magic-bento-card magic-bento-hero" style={{ padding: 0, border: 'none', background: 'transparent', backdropFilter: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'auto' }}>
                <TiltedCard
                  imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
                  altText="Kendrick Lamar - GNX Album Cover"
                  captionText="Kendrick Lamar - GNX"
                  containerHeight="180px"
                  containerWidth="180px"
                  imageHeight="180px"
                  imageWidth="180px"
                  rotateAmplitude={12}
                  scaleOnHover={1.05}
                  showMobileWarning={false}
                  showTooltip
                  displayOverlayContent
                  overlayContent={
                    <p className="tilted-card-demo-text" style={{ marginTop: '130px', marginLeft: '5px', padding: '5px 10px', fontSize: '11px' }}>
                      Kendrick Lamar - GNX
                    </p>
                  }
                />
              </div>

              <MagicBento 
                label="05" 
                title="Systems" 
                description="Python, Java, C, Database systems, and SQL."
                glowColor="0, 255, 100"
              />
              <MagicBento 
                label="06" 
                title="Architecture" 
                description="Building scalable software architectures."
                glowColor="255, 150, 0"
              />
              <MagicBento 
                label="07" 
                title="Git & GitHub" 
                description="Version control and modern workflows."
                glowColor="200, 0, 255"
              />
              <MagicBento 
                label="08" 
                title="Future Interfaces" 
                description="Passionate about futuristic tech and interactive storytelling."
                glowColor="255, 255, 0"
              />
            </div>
          </div>
        </section>
      </main>
    </BrowserRouter>
  );
}

export default App;

import React, { useEffect, useRef, useState } from 'react';
import './HeroSection.css';

const frameCount = 240;
const currentFrame = (index) => `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

const preloadImages = () => {
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
  }
};

export default function HeroSection() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [images, setImages] = useState([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Preload images and store them
    const loadedImages = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
        if (loadedCount === 1 && canvasRef.current) {
          // Draw the first frame as soon as it loads
          const canvas = canvasRef.current;
          const context = canvas.getContext('2d');
          canvas.width = 1920;
          canvas.height = 1080;
          context.drawImage(img, 0, 0);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    canvas.width = 1920;
    canvas.height = 1080;

    let animationFrameId;

    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const { top, height } = containerRef.current.getBoundingClientRect();
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress exclusively over this container's 300vh minus 100vh viewport
      const offsetTop = containerRef.current.offsetTop;
      const scrollableHeight = height - viewportHeight;
      const scrolled = scrollY - offsetTop;
      
      let fraction = scrolled / scrollableHeight;
      fraction = Math.max(0, Math.min(1, fraction));
      
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(fraction * frameCount)
      );

      // We use requestAnimationFrame to actually draw to avoid scroll jank
      if (images[frameIndex] && images[frameIndex].complete) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(() => {
          context.clearRect(0, 0, canvas.width, canvas.height);
          // Optional calculation to maintain aspect ratio and center could go here
          // but assuming frames are uniformly sized 1920x1080 and we cover the canvas.
          
          // Draw full frame black background over canvas first to prevent edge bleeding
          context.fillStyle = '#050505';
          context.fillRect(0, 0, canvas.width, canvas.height);
          
          // Draw image
          context.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
          
          // Dispatch custom event to drive UI elements based on fraction
          window.dispatchEvent(new CustomEvent('scrollProgress', { detail: fraction }));
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initial render
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [images]);

  // React state for overlay opacities avoiding deep component re-renders
  // We'll use CSS custom properties on a ref to make it buttery smooth
  const overlayRef = useRef(null);
  
  useEffect(() => {
    const handleProgress = (e) => {
      const p = e.detail;

      if (p >= 0.95) {
        setShowText(true);
      } else {
        setShowText(false);
      }

      if (!overlayRef.current) return;
      
      const rootURL = overlayRef.current;
      
      // Phase 0: 0 - 15% (Intro)
      let phase0Opacity = p < 0.15 ? 1 - (p / 0.15) : 0;
      let phase0Transform = p < 0.15 ? -p * 200 : -30;
      
      // Phase 1: 15% - 40% (Lid Opens - Left)
      let phase1Opacity = p > 0.15 && p < 0.40 ? Math.sin(((p - 0.15) / 0.25) * Math.PI) : 0;
      let phase1Transform = p > 0.15 && p < 0.40 ? 0 : 30;

      // Phase 2: 40% - 65% (Internals - Right)
      let phase2Opacity = p > 0.40 && p < 0.65 ? Math.sin(((p - 0.40) / 0.25) * Math.PI) : 0;
      let phase2Transform = p > 0.40 && p < 0.65 ? 0 : 30;

      // Phase 3: 65% - 85% (Ports Focus - Center Bottomish)
      let phase3Opacity = p > 0.65 && p < 0.85 ? Math.sin(((p - 0.65) / 0.20) * Math.PI) : 0;
      let phase3Transform = p > 0.65 && p < 0.85 ? 0 : 30;

      // Phase 4: 85% - 100% (Outro)
      let phase4Opacity = p > 0.85 ? (p - 0.85) / 0.15 : 0;
      let phase4Transform = p > 0.85 ? (1 - p) * 100 : 30;

      rootURL.style.setProperty('--p0-o', phase0Opacity);
      rootURL.style.setProperty('--p0-t', `${phase0Transform}px`);
      
      rootURL.style.setProperty('--p1-o', phase1Opacity);
      rootURL.style.setProperty('--p1-t', `${phase1Transform}px`);
      
      rootURL.style.setProperty('--p2-o', phase2Opacity);
      rootURL.style.setProperty('--p2-t', `${phase2Transform}px`);
      
      rootURL.style.setProperty('--p3-o', phase3Opacity);
      rootURL.style.setProperty('--p3-t', `${phase3Transform}px`);
      
      rootURL.style.setProperty('--p4-o', phase4Opacity);
      rootURL.style.setProperty('--p4-t', `${phase4Transform}px`);
    };

    window.addEventListener('scrollProgress', handleProgress);
    return () => window.removeEventListener('scrollProgress', handleProgress);
  }, []);

  return (
    <div className="scroll-container" ref={containerRef}>
      <div className="sticky-wrapper">
        <canvas ref={canvasRef} className="hero-canvas" />
        
        {/* Loading Indicator */}
        {imagesLoaded < frameCount && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading cinematic experience... {Math.round((imagesLoaded / frameCount) * 100)}%</p>
          </div>
        )}

        {/* Text Overlays - Hardware Accelerated via CSS Variables */}
        <div className="text-overlays" ref={overlayRef}>
        </div>

        {/* Static text overlay unconditionally placed here, visibility driven by showText without CSS transitions */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 50,
          display: showText ? 'block' : 'none',
          pointerEvents: 'none'
        }}>
          <h1 style={{ fontFamily: '"Oswald", sans-serif', textTransform: 'uppercase', fontSize: '80px', letterSpacing: '0.05em', color: 'white', textShadow: '0 4px 20px rgba(0,0,0,0.8)', margin: 0 }}>
            hi i am vir
          </h1>
        </div>
      </div>
    </div>
  );
}

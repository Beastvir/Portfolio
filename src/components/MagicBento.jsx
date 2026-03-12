import React, { useRef } from 'react';
import './MagicBento.css';

export default function MagicBento({
  title,
  description,
  label,
  textAutoHide = true,
  enableStars = false,
  enableSpotlight = false,
  enableBorderGlow = true,
  enableTilt = false,
  enableMagnetism = false,
  clickEffect = false,
  spotlightRadius = 400,
  particleCount = 12,
  glowColor = "132, 0, 255",
  disableAnimations = false,
  children,
  className = ""
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || disableAnimations) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--glow-x', `${x}px`);
    cardRef.current.style.setProperty('--glow-y', `${y}px`);
    cardRef.current.style.setProperty('--glow-intensity', '1');
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--glow-intensity', '0');
  };

  const cssProps = {
    '--purple-primary': `rgba(${glowColor}, 1)`,
    '--purple-glow': `rgba(${glowColor}, 0.2)`,
    '--purple-border': `rgba(${glowColor}, 0.8)`,
    '--glow-radius': `${spotlightRadius}px`
  };

  const textCss = textAutoHide ? 'magic-bento-card--text-autohide' : '';
  const borderCss = enableBorderGlow ? 'magic-bento-card--border-glow' : '';

  return (
    <div
      ref={cardRef}
      className={`magic-bento-card ${textCss} ${borderCss} ${className}`}
      style={cssProps}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="magic-bento-card__header">
        <span className="magic-bento-card__label">{label}</span>
      </div>
      <div className="magic-bento-card__content">
        {title && <h3 className="magic-bento-card__title">{title}</h3>}
        {description && <p className="magic-bento-card__description">{description}</p>}
        {children}
      </div>
    </div>
  );
}

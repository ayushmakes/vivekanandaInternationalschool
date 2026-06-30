import React from 'react';
import './Hero.css';
import { useSiteContext } from '../../context/SiteContext';

const Hero: React.FC = () => {
  const { content, setAdmissionModalOpen } = useSiteContext();

  const getShapeClass = (shape: string) => {
    switch(shape) {
      case 'circle': return 'shape-circle';
      case 'blob': return 'shape-blob';
      case 'hexagon': return 'shape-hexagon';
      case 'rounded-rect': return 'shape-rounded-rect';
      default: return 'shape-circle';
    }
  };

  const getAnimationClass = (anim: string) => {
    switch(anim) {
      case 'float-slow': return 'anim-float-slow';
      case 'float-fast': return 'anim-float-fast';
      case 'parallax': return 'anim-parallax';
      default: return 'anim-float-slow';
    }
  };

  return (
    <section className="premium-hero-section" id="about">
      {/* Abstract Background Elements */}
      <div className="bg-abstract bg-blob-1"></div>
      <div className="bg-abstract bg-blob-2"></div>
      <div className="bg-abstract bg-circle"></div>
      
      {/* 3-Column Layout */}
      <div className="premium-hero-container">
        
        {/* Left Column: Floating Cards */}
        <div className="hero-column column-left hidden-mobile">
          {content.heroLeftImages?.map((card, index) => (
            <div 
              key={card.id || `l-${index}`} 
              className={`hero-image-card card-pos-l${index + 1} ${getAnimationClass(card.animation)}`}
            >
              <div className={`hero-image-wrapper ${getShapeClass(card.shape)}`}>
                <img src={card.url} alt={`Hero Gallery ${index + 1}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Center Column: Text Content */}
        <div className="hero-column column-center">
          <div className="hero-content text-center">
            <h1 className="hero-title">
              {content.heroTitle.split('\n').map((line, i) => (
                <span key={i} className="hero-title-line">
                  {line}
                </span>
              ))}
            </h1>
            
            <div className="hero-subtitle-box">
              <p className="appointment-text">{content.heroSubtitle}</p>
              <div className="subtitle-divider"></div>
              <p className="admissions-open">{content.admissionsOpenText}</p>
            </div>

            <button onClick={() => setAdmissionModalOpen(true)} className="btn-premium-hero">
              {content.heroButtonText || "APPLY FOR ADMISSION >"}
            </button>
          </div>
        </div>

        {/* Right Column: Floating Cards */}
        <div className="hero-column column-right hidden-mobile">
          {content.heroRightImages?.map((card, index) => (
            <div 
              key={card.id || `r-${index}`} 
              className={`hero-image-card card-pos-r${index + 1} ${getAnimationClass(card.animation)}`}
            >
              <div className={`hero-image-wrapper ${getShapeClass(card.shape)}`}>
                <img src={card.url} alt={`Hero Gallery Right ${index + 1}`} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;

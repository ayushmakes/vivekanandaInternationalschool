import React from 'react';
import './About.css';
import { Target, Heart, Sparkles } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'Target': return <Target size={24} />;
    case 'Heart': return <Heart size={24} />;
    case 'Sparkles': return <Sparkles size={24} />;
    default: return <Target size={24} />;
  }
};

const About: React.FC = () => {
  const { content } = useSiteContext();
  const about = content.aboutData;

  if (!about) return null;

  return (
    <section className="about-section" id="about-us">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <img src={about.imageUrl} alt="Our Campus" className="about-image" />
            <div className="about-experience-badge">
              <span className="years">{about.yearsOfExcellence}</span>
              <span className="text">Years of<br/>Excellence</span>
            </div>
          </div>
          
          <div className="about-content">
            <span className="badge badge-yellow">{about.visionBadge}</span>
            <h2 className="section-title text-green-dark">{about.title}</h2>
            <p className="about-description">{about.description}</p>
            
            <div className="about-features">
              {about.features?.map((feature, idx) => (
                <div key={idx} className="about-feature">
                  <div className={`feature-icon-wrapper bg-${feature.colorClass}-light text-${feature.colorClass}-dark`}>
                    {getIconComponent(feature.iconName)}
                  </div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import './Facilities.css';
import { ArrowRight, Trophy, BookOpen, MonitorPlay, Users, Leaf, Trees, Microscope, Activity } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

// Helper to map string to Lucide icon component dynamically
const getIconComponent = (iconName: string, size = 32) => {
  switch (iconName) {
    case 'Trophy': return <Trophy size={size} />;
    case 'Users': return <Users size={size} />;
    case 'MonitorPlay': return <MonitorPlay size={size} />;
    case 'BookOpen': return <BookOpen size={size} />;
    default: return <Activity size={size} />;
  }
};

const Facilities: React.FC = () => {
  const { content } = useSiteContext();
  const facilities = content.facilitiesCards || [];
  const stats = content.facilitiesStats || [];

  return (
    <section className="facilities-section-premium" id="facilities">
      {/* Abstract Background Decorations */}
      <div className="fac-decor fac-leaf"><Leaf size={48} /></div>
      <div className="fac-decor fac-tree"><Trees size={64} /></div>
      <div className="fac-decor fac-microscope"><Microscope size={54} /></div>
      <div className="fac-decor fac-activity"><Activity size={48} /></div>

      <div className="container-full">
        <div className="facilities-header-premium text-center">
          <span className="premium-badge-green">CAMPUS LIFE & FACILITIES</span>
          <h2 className="premium-section-title-green">Life Beyond the Classroom</h2>
          <p className="premium-section-subtitle-green">
            Explore sports, technology, arts and student activities.
          </p>
        </div>

        {/* Horizontal Scrolling Carousel */}
        <div className="facilities-carousel-wrapper">
          <div className="facilities-carousel-premium">
            {facilities.map((fac) => (
              <div key={fac.id} className="premium-facility-card">
                <div className="premium-facility-img-wrapper">
                  <img src={fac.imageUrl} alt={fac.title} className="premium-facility-img" />
                </div>
                <div className="premium-facility-content">
                  <h3 className="premium-facility-title">{fac.title}</h3>
                  <p className="premium-facility-desc">{fac.description}</p>
                  <a href="#explore" className="premium-explore-link">
                    Explore <ArrowRight size={18} className="arrow-icon" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Strip */}
        <div className="premium-facilities-stats-wrapper">
          <div className="premium-facilities-stats">
            {stats.map(stat => (
              <div key={stat.id} className="premium-stat-item">
                <div className="stat-icon-wrapper">
                  {getIconComponent(stat.iconName, 28)}
                </div>
                <div className="stat-text-wrapper">
                  <h4 className="stat-value">{stat.value}</h4>
                  <p className="stat-label">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Call To Action */}
        <div className="text-center mt-12">
          <a href="#tour" className="btn-premium-solid-green">
            {content.facilitiesCTA || 'Tour Our Facilities'} <ArrowRight size={20} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Facilities;

import React from 'react';
import './Programs.css';
import { Baby, Backpack, Microscope, GraduationCap, ArrowRight, BookOpen, Book, Atom, Pencil } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

// Helper to map string to Lucide icon component dynamically
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'Baby': return <Baby size={32} />;
    case 'Backpack': return <Backpack size={32} />;
    case 'Microscope': return <Microscope size={32} />;
    case 'GraduationCap': return <GraduationCap size={32} />;
    case 'Book': return <Book size={32} />;
    default: return <BookOpen size={32} />;
  }
};

const Programs: React.FC = () => {
  const { content } = useSiteContext();
  const programs = content.programs || [];

  return (
    <section className="programs-section-premium" id="programs">
      {/* Floating 3D-style Decorations */}
      <div className="program-decoration decor-book"><Book size={48} /></div>
      <div className="program-decoration decor-atom"><Atom size={48} /></div>
      <div className="program-decoration decor-cap"><GraduationCap size={48} /></div>
      <div className="program-decoration decor-pencil"><Pencil size={48} /></div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="programs-header-premium text-center">
          <span className="premium-badge">ACADEMICS & PROGRAMS</span>
          <h2 className="premium-section-title">Discover Our Programs</h2>
          <p className="premium-section-subtitle">
            A curriculum designed to nurture curiosity, creativity, and excellence.
          </p>
        </div>

        <div className="premium-programs-grid">
          {programs.map((program) => (
            <div key={program.id} className="premium-program-card">
              <div className="premium-card-image-wrapper">
                <img src={program.imageUrl} alt={program.title} className="premium-card-image" />
                <div className="premium-icon-badge">
                  {getIconComponent(program.iconName)}
                </div>
              </div>
              
              <div className="premium-card-content">
                <h3 className="premium-card-title">
                  {program.title.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                </h3>
                <p className="premium-card-desc">{program.description}</p>
                <a href={program.link} className="premium-read-more">
                  <span>Read More</span>
                  <ArrowRight size={18} className="arrow-icon" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="programs-action-premium text-center">
          <a href="#curriculum" className="btn-premium-solid">
            <BookOpen size={20} /> View Full Curriculum
          </a>
        </div>
      </div>
    </section>
  );
};

export default Programs;

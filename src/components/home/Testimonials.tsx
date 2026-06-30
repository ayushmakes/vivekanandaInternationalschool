import React from 'react';
import './Testimonials.css';
import { Star, Quote } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const Testimonials: React.FC = () => {
  const { content } = useSiteContext();
  const testimonials = content.testimonials || [];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="text-center mb-12">
          <span className="badge badge-yellow">TESTIMONIALS</span>
          <h2 className="section-title">What Parents Say</h2>
          <p className="section-subtitle">
            Don't just take our word for it. Hear from the families 
            who are part of the VIS community.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <Quote className="quote-icon" size={32} />
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="star-icon" fill="currentColor" />
                ))}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div>
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

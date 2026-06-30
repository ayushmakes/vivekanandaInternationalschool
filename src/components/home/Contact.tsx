import React, { useState } from 'react';
import './Contact.css';
import { MapPin, Phone, Mail, Clock, Send, Leaf, Mailbox, Send as PaperPlane } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const Contact: React.FC = () => {
  const { content, addSubmission } = useSiteContext();
  const contactInfo = content.contactInfo || {};
  const mapUrl = content.mapUrl;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // We reuse addSubmission but maybe prefix the message with "CONTACT FORM:"
    addSubmission({
      studentName: formData.name,
      mobileNumber: formData.phone,
      email: formData.email,
      message: `CONTACT FORM: ${formData.message}`,
      classApplyingFor: 'N/A',
      parentName: 'N/A',
      city: 'N/A'
    });
    setSubmitted(true);
    setFormData({ name: '', phone: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="contact-section-premium" id="contact">
      <div className="contact-decor contact-leaf-1"><Leaf size={48} /></div>
      <div className="contact-decor contact-mailbox"><Mailbox size={64} /></div>
      <div className="contact-decor contact-plane"><PaperPlane size={54} /></div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="contact-grid">
          {/* Left Column: Info */}
          <div className="contact-info-col">
            <span className="premium-badge-green">ADMISSIONS & CONTACT</span>
            <h2 className="premium-section-title-white">Join Our Community</h2>
            <p className="premium-section-subtitle-light">
              We welcome curious minds and bright futures. Get in touch with us to start your journey.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="cd-icon-box"><MapPin size={24} /></div>
                <div className="cd-text">
                  <h5>Campus Address</h5>
                  <p>{contactInfo.address}</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="cd-icon-box"><Phone size={24} /></div>
                <div className="cd-text">
                  <h5>Phone Number</h5>
                  <p>{contactInfo.phone}</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="cd-icon-box"><Mail size={24} /></div>
                <div className="cd-text">
                  <h5>Email Address</h5>
                  <p>{contactInfo.email}</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="cd-icon-box"><Clock size={24} /></div>
                <div className="cd-text">
                  <h5>Office Hours</h5>
                  <p>{contactInfo.officeHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <h3 className="form-card-title">Send us a Message</h3>
              
              {submitted ? (
                <div className="contact-success-msg">
                  <h4>Message Sent Successfully!</h4>
                  <p>Our team will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-premium-form">
                  <div className="form-group-premium">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter your name" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="form-row-premium">
                    <div className="form-group-premium">
                      <label>Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="Your phone" 
                        required 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div className="form-group-premium">
                      <label>Email Address</label>
                      <input 
                        type="email" 
                        placeholder="Your email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="form-group-premium">
                    <label>Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="How can we help you?" 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-premium-solid-green full-width">
                    <Send size={18} className="mr-2" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map Preview */}
      <div className="map-preview-container">
        {mapUrl ? (
          <iframe 
            src={mapUrl} 
            width="100%" 
            height="100%" 
            style={{border: 0}} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="School Location Map"
          ></iframe>
        ) : (
          <div className="map-placeholder">
            <MapPin size={48} />
            <p>Map Location Not Set</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;

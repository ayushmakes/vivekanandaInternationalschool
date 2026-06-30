import React from 'react';
import './Footer.css';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Footer: React.FC = () => {
  const { content } = useSiteContext();
  const socialLinks = content.socialLinks || { facebook: '', twitter: '', instagram: '', linkedin: '' };
  const quickLinks = content.footerLinks || [];
  const programs = content.programs || [];
  const contactInfo = content.contactInfo || { address: '', phone: '', email: '', officeHours: '' };

  return (
    <footer className="footer-premium">
      <div className="container footer-container">
        
        {/* Brand & Newsletter */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <div className="logo-icon-footer">
              <span className="logo-text-v">V</span>
            </div>
            <div className="logo-text">
              <h2 style={{color: '#FFFFFF'}}>{content.brandName}</h2>
              <p style={{color: '#A5D6A7'}}>{content.brandSubtitle}</p>
            </div>
          </div>
          <p className="footer-desc">
            Empowering students with knowledge, values, and the skills to shape a better tomorrow.
          </p>
          
          <div className="newsletter-box">
            <h4>Subscribe to Newsletter</h4>
            <div className="newsletter-input-group">
              <input type="email" placeholder="Your email address" />
              <button className="newsletter-btn"><Send size={16} /></button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col links-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            {quickLinks.map(link => (
              <li key={link.id}><a href={link.url}>{link.label}</a></li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div className="footer-col links-col">
          <h3 className="footer-heading">Our Programs</h3>
          <ul className="footer-links">
            {programs.slice(0, 4).map(prog => (
              <li key={prog.id}><a href={prog.link}>{prog.title.replace('\n', ' ')}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact info overlay */}
        <div className="footer-col contact-col">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={18} className="fc-icon" />
              <span>{contactInfo.address}</span>
            </li>
            <li>
              <Phone size={18} className="fc-icon" />
              <span>{contactInfo.phone}</span>
            </li>
            <li>
              <Mail size={18} className="fc-icon" />
              <span>{contactInfo.email}</span>
            </li>
          </ul>
          
          <div className="footer-social">
            {socialLinks.facebook && <a href={socialLinks.facebook} className="social-icon"><FacebookIcon /></a>}
            {socialLinks.twitter && <a href={socialLinks.twitter} className="social-icon"><TwitterIcon /></a>}
            {socialLinks.instagram && <a href={socialLinks.instagram} className="social-icon"><InstagramIcon /></a>}
            {socialLinks.linkedin && <a href={socialLinks.linkedin} className="social-icon"><LinkedinIcon /></a>}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} {content.brandName} {content.brandSubtitle}. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState } from 'react';
import './Admissions.css';
import { User, BookOpen, Users, Phone, Mail, Calendar, MapPin, Home, MessageSquare, Send, Lock, X } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const Admissions: React.FC = () => {
  const { addSubmission, isAdmissionModalOpen, setAdmissionModalOpen } = useSiteContext();
  const [formData, setFormData] = useState({
    studentName: '',
    classApplyingFor: '',
    parentName: '',
    mobileNumber: '',
    email: '',
    city: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSubmission(formData);
    setSubmitted(true);
    setFormData({
      studentName: '', classApplyingFor: '', parentName: '',
      mobileNumber: '', email: '', city: '', message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (!isAdmissionModalOpen) return null;

  return (
    <div className="admissions-modal-overlay">
      <div className="admissions-modal-content">
        <button className="modal-close-btn" onClick={() => setAdmissionModalOpen(false)}>
          <X size={24} />
        </button>
        <div className="text-center mb-10">
          <h2 className="section-title text-green-dark">Admission Enquiry Form</h2>
          <p className="section-subtitle">
            Fill this simple form and our admission team will contact you shortly.
          </p>
        </div>

        <div className="form-card">
          {submitted ? (
            <div className="success-message" style={{textAlign: 'center', padding: '40px', background: '#F0FDF4', borderRadius: '12px', border: '1px solid #BBF7D0'}}>
              <h3 style={{color: '#166534', fontSize: '1.25rem', marginBottom: '8px'}}>Application Submitted Successfully!</h3>
              <p style={{color: '#15803D'}}>Thank you for your interest. Our admissions team will contact you shortly.</p>
            </div>
          ) : (
          <form className="admission-form" onSubmit={handleSubmit}>
            
            {/* Student Information */}
            <div className="form-section">
              <div className="form-section-title">
                <User className="section-icon" size={20} />
                <h3>Student Information</h3>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Student Full Name <span className="required">*</span></label>
                  <div className="input-with-icon">
                    <User className="input-icon" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter student full name" 
                      required 
                      value={formData.studentName}
                      onChange={e => setFormData({...formData, studentName: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Class Applying For <span className="required">*</span></label>
                  <div className="input-with-icon">
                    <BookOpen className="input-icon" size={18} />
                    <select 
                      required 
                      value={formData.classApplyingFor}
                      onChange={e => setFormData({...formData, classApplyingFor: e.target.value})}
                    >
                      <option value="" disabled>Select class</option>
                      <option value="playgroup">Playgroup</option>
                      <option value="primary">Primary (1-5)</option>
                      <option value="middle">Middle School (6-8)</option>
                      <option value="secondary">Secondary (9-10)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Parent Information */}
            <div className="form-section">
              <div className="form-section-title">
                <Users className="section-icon" size={20} />
                <h3>Parent Information</h3>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Parent / Guardian Name <span className="required">*</span></label>
                  <div className="input-with-icon">
                    <User className="input-icon" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter parent or guardian name" 
                      required 
                      value={formData.parentName}
                      onChange={e => setFormData({...formData, parentName: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Relationship <span className="required">*</span></label>
                  <div className="input-with-icon">
                    <Users className="input-icon" size={18} />
                    <select required defaultValue="">
                      <option value="" disabled>Select relationship</option>
                      <option value="father">Father</option>
                      <option value="mother">Mother</option>
                      <option value="guardian">Guardian</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Mobile Number <span className="required">*</span></label>
                  <div className="input-with-icon">
                    <Phone className="input-icon" size={18} />
                    <input 
                      type="tel" 
                      placeholder="Enter mobile number" 
                      required 
                      value={formData.mobileNumber}
                      onChange={e => setFormData({...formData, mobileNumber: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Alternate Mobile Number <span className="optional">(Optional)</span></label>
                  <div className="input-with-icon">
                    <Phone className="input-icon" size={18} />
                    <input type="tel" placeholder="Enter alternate mobile number" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address <span className="optional">(Optional)</span></label>
                  <div className="input-with-icon">
                    <Mail className="input-icon" size={18} />
                    <input 
                      type="email" 
                      placeholder="Enter email address" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Basic Information */}
            <div className="form-section">
              <div className="form-section-title">
                <MapPin className="section-icon" size={20} />
                <h3>Basic Information</h3>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date of Birth <span className="optional">(Optional)</span></label>
                  <div className="input-with-icon">
                    <Calendar className="input-icon" size={18} />
                    <input type="date" placeholder="Select date of birth" />
                  </div>
                </div>
                <div className="form-group">
                  <label>City <span className="required">*</span></label>
                  <div className="input-with-icon">
                    <MapPin className="input-icon" size={18} />
                    <input 
                      type="text" 
                      placeholder="Enter city" 
                      required 
                      value={formData.city}
                      onChange={e => setFormData({...formData, city: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Address <span className="optional">(Optional)</span></label>
                  <div className="input-with-icon">
                    <Home className="input-icon" size={18} />
                    <input type="text" placeholder="Enter address" />
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="form-section">
              <div className="form-section-title">
                <MessageSquare className="section-icon" size={20} />
                <h3>Message</h3>
              </div>
              <div className="form-group">
                <label>Any Questions / Message <span className="optional">(Optional)</span></label>
                <div className="input-with-icon textarea-icon">
                  <MessageSquare className="input-icon" size={18} />
                  <textarea 
                    placeholder="Type your message here..." 
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full submit-btn">
              <Send size={18} /> Apply for Admission
            </button>

            <div className="security-notice text-center">
              <Lock size={14} className="lock-icon" />
              <span>Your information is safe with us. We respect your privacy.</span>
            </div>
          </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admissions;

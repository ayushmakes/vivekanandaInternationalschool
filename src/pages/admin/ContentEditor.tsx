import React, { useState, useEffect } from 'react';
import { Save, CheckCircle } from 'lucide-react';
import { useSiteContext, type SiteContent, type HeroImageCard, type ProgramCardData, type FacilityCardData, type FacilityStat, type ContactInfo, type SocialLinks } from '../../context/SiteContext';

const ContentEditor: React.FC = () => {
  const { content, updateContent } = useSiteContext();
  const [formData, setFormData] = useState<SiteContent>(content);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setFormData(content);
  }, [content]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (side: 'heroLeftImages' | 'heroRightImages', index: number, field: keyof HeroImageCard, value: string) => {
    setFormData(prev => {
      const newImages = [...prev[side]];
      newImages[index] = { ...newImages[index], [field]: value };
      return { ...prev, [side]: newImages };
    });
  };

  const handleProgramChange = (index: number, field: keyof ProgramCardData, value: string) => {
    setFormData(prev => {
      const newPrograms = [...(prev.programs || [])];
      newPrograms[index] = { ...newPrograms[index], [field]: value };
      return { ...prev, programs: newPrograms };
    });
  };

  const handleFacilityChange = (index: number, field: keyof FacilityCardData, value: string) => {
    setFormData(prev => {
      const newFacilities = [...(prev.facilitiesCards || [])];
      newFacilities[index] = { ...newFacilities[index], [field]: value };
      return { ...prev, facilitiesCards: newFacilities };
    });
  };

  const handleStatChange = (index: number, field: keyof FacilityStat, value: string) => {
    setFormData(prev => {
      const newStats = [...(prev.facilitiesStats || [])];
      newStats[index] = { ...newStats[index], [field]: value };
      return { ...prev, facilitiesStats: newStats };
    });
  };

  const handleContactChange = (field: keyof ContactInfo, value: string) => {
    setFormData(prev => ({
      ...prev,
      contactInfo: { ...prev.contactInfo, [field]: value }
    }));
  };

  const handleSocialChange = (field: keyof SocialLinks, value: string) => {
    setFormData(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [field]: value }
    }));
  };

  const handleAboutChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      aboutData: { ...prev.aboutData, [field]: value } as any
    }));
  };

  const handleTestimonialChange = (index: number, field: string, value: string | number) => {
    setFormData(prev => {
      const newTest = [...(prev.testimonials || [])];
      newTest[index] = { ...newTest[index], [field]: value } as any;
      return { ...prev, testimonials: newTest };
    });
  };

  const handleFaqChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newFaq = [...(prev.faqs || [])];
      newFaq[index] = { ...newFaq[index], [field]: value } as any;
      return { ...prev, faqs: newFaq };
    });
  };

  const handleSave = () => {
    updateContent(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const renderImageEditor = (side: 'heroLeftImages' | 'heroRightImages', title: string) => (
    <div style={{ marginTop: '24px' }}>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>{title}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {formData[side]?.map((img, index) => (
          <div key={img.id} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '0.9rem' }}>Card {index + 1}</p>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Image URL</label>
              <input 
                type="text" 
                value={img.url}
                onChange={(e) => handleImageChange(side, index, 'url', e.target.value)}
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Shape</label>
              <select 
                value={img.shape}
                onChange={(e) => handleImageChange(side, index, 'shape', e.target.value as any)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              >
                <option value="circle">Circle</option>
                <option value="blob">Blob</option>
                <option value="hexagon">Hexagon</option>
                <option value="rounded-rect">Rounded Rectangle</option>
              </select>
            </div>
            <div className="admin-form-group">
              <label style={{ fontSize: '0.8rem' }}>Animation</label>
              <select 
                value={img.animation}
                onChange={(e) => handleImageChange(side, index, 'animation', e.target.value as any)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }}
              >
                <option value="float-slow">Float Slow</option>
                <option value="float-fast">Float Fast</option>
                <option value="parallax">Parallax</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="admin-card" style={{maxWidth: '900px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
        <h2 style={{fontSize: '1.25rem', fontWeight: 600}}>Website Content Editor</h2>
        <button onClick={handleSave} className="admin-btn">
          {saved ? <CheckCircle size={18} /> : <Save size={18} />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="admin-form-group">
        <label>Brand/School Name</label>
        <input 
          type="text" 
          name="brandName"
          value={formData.brandName || ''}
          onChange={handleChange}
        />
      </div>

      <div className="admin-form-group">
        <label>Brand Subtitle</label>
        <input 
          type="text" 
          name="brandSubtitle"
          value={formData.brandSubtitle || ''}
          onChange={handleChange}
        />
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>Search Engine Optimization (SEO)</h2>
      
      <div className="admin-form-group">
        <label>SEO Title (Appears in Browser Tab)</label>
        <input 
          type="text" 
          name="seoTitle"
          value={formData.seoTitle || ''}
          onChange={handleChange}
          placeholder="e.g., Vivekananda International School | Empowering Minds"
        />
      </div>
      
      <div className="admin-form-group">
        <label>SEO Meta Description</label>
        <textarea 
          name="seoDescription"
          value={formData.seoDescription || ''}
          onChange={handleChange}
          rows={3}
          placeholder="A brief description of your school for search engine results..."
        />
      </div>

      <div className="admin-form-group">
        <label>SEO Meta Keywords (Comma separated)</label>
        <input 
          type="text" 
          name="seoKeywords"
          value={formData.seoKeywords || ''}
          onChange={handleChange}
          placeholder="e.g., school, education, best school in city, admissions"
        />
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />

      <div className="admin-form-group">
        <label>Hero Title (Use \n for new lines)</label>
        <textarea 
          name="heroTitle"
          value={formData.heroTitle}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="admin-form-group">
          <label>Hero Subtitle (Appointment Text)</label>
          <input 
            type="text" 
            name="heroSubtitle"
            value={formData.heroSubtitle}
            onChange={handleChange}
          />
        </div>

        <div className="admin-form-group">
          <label>Admissions Open Text</label>
          <input 
            type="text" 
            name="admissionsOpenText"
            value={formData.admissionsOpenText}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="admin-form-group">
        <label>Hero Button Text</label>
        <input 
          type="text" 
          name="heroButtonText"
          value={formData.heroButtonText || ''}
          onChange={handleChange}
        />
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600}}>Floating Image Cards Configuration</h2>

      {renderImageEditor('heroLeftImages', 'Left Column Images')}
      {renderImageEditor('heroRightImages', 'Right Column Images')}
      
      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>Academics & Programs</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {formData.programs?.map((prog, index) => (
          <div key={prog.id} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '1rem' }}>Program {index + 1}</p>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Title</label>
              <input 
                type="text" 
                value={prog.title}
                onChange={(e) => handleProgramChange(index, 'title', e.target.value)}
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Description</label>
              <textarea 
                rows={3}
                value={prog.description}
                onChange={(e) => handleProgramChange(index, 'description', e.target.value)}
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Icon Name (e.g. Baby, Backpack, Microscope, GraduationCap, Book)</label>
              <input 
                type="text" 
                value={prog.iconName}
                onChange={(e) => handleProgramChange(index, 'iconName', e.target.value)}
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Image URL</label>
              <input 
                type="text" 
                value={prog.imageUrl}
                onChange={(e) => handleProgramChange(index, 'imageUrl', e.target.value)}
              />
            </div>
            <div className="admin-form-group">
              <label style={{ fontSize: '0.8rem' }}>Link Destination</label>
              <input 
                type="text" 
                value={prog.link}
                onChange={(e) => handleProgramChange(index, 'link', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>Campus Life & Facilities</h2>
      
      <h3 style={{ fontSize: '1.05rem', marginBottom: '12px' }}>Carousel Cards</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        {formData.facilitiesCards?.map((fac, index) => (
          <div key={fac.id} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '1rem' }}>Facility {index + 1}</p>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Title</label>
              <input 
                type="text" 
                value={fac.title}
                onChange={(e) => handleFacilityChange(index, 'title', e.target.value)}
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Description</label>
              <textarea 
                rows={2}
                value={fac.description}
                onChange={(e) => handleFacilityChange(index, 'description', e.target.value)}
              />
            </div>
            <div className="admin-form-group">
              <label style={{ fontSize: '0.8rem' }}>Image URL</label>
              <input 
                type="text" 
                value={fac.imageUrl}
                onChange={(e) => handleFacilityChange(index, 'imageUrl', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: '1.05rem', marginBottom: '12px' }}>Statistics Strip</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {formData.facilitiesStats?.map((stat, index) => (
          <div key={stat.id} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Value</label>
              <input 
                type="text" 
                value={stat.value}
                onChange={(e) => handleStatChange(index, 'value', e.target.value)}
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem' }}>Label</label>
              <input 
                type="text" 
                value={stat.label}
                onChange={(e) => handleStatChange(index, 'label', e.target.value)}
              />
            </div>
            <div className="admin-form-group">
              <label style={{ fontSize: '0.8rem' }}>Icon</label>
              <input 
                type="text" 
                value={stat.iconName}
                onChange={(e) => handleStatChange(index, 'iconName', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="admin-form-group">
        <label>Facilities CTA Button</label>
        <input 
          type="text" 
          name="facilitiesCTA"
          value={formData.facilitiesCTA || ''}
          onChange={handleChange}
        />
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>About Us Section</h2>
      <div className="admin-form-group">
        <label>Vision Badge Text</label>
        <input type="text" value={formData.aboutData?.visionBadge || ''} onChange={(e) => handleAboutChange('visionBadge', e.target.value)} />
      </div>
      <div className="admin-form-group">
        <label>Section Title</label>
        <input type="text" value={formData.aboutData?.title || ''} onChange={(e) => handleAboutChange('title', e.target.value)} />
      </div>
      <div className="admin-form-group">
        <label>Description</label>
        <textarea rows={4} value={formData.aboutData?.description || ''} onChange={(e) => handleAboutChange('description', e.target.value)} />
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>Testimonials</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {formData.testimonials?.map((test, index) => (
          <div key={test.id} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label>Parent Name</label>
              <input type="text" value={test.name} onChange={(e) => handleTestimonialChange(index, 'name', e.target.value)} />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label>Role</label>
              <input type="text" value={test.role} onChange={(e) => handleTestimonialChange(index, 'role', e.target.value)} />
            </div>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label>Content</label>
              <textarea rows={3} value={test.content} onChange={(e) => handleTestimonialChange(index, 'content', e.target.value)} />
            </div>
          </div>
        ))}
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>Frequently Asked Questions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {formData.faqs?.map((faq, index) => (
          <div key={index} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
            <div className="admin-form-group" style={{ marginBottom: '12px' }}>
              <label>Question</label>
              <input type="text" value={faq.question} onChange={(e) => handleFaqChange(index, 'question', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>Answer</label>
              <textarea rows={2} value={faq.answer} onChange={(e) => handleFaqChange(index, 'answer', e.target.value)} />
            </div>
          </div>
        ))}
      </div>

      <hr style={{ margin: '32px 0', borderTop: '1px solid #E2E8F0' }} />
      <h2 style={{fontSize: '1.15rem', fontWeight: 600, marginBottom: '16px'}}>Contact & Footer</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        <div className="admin-form-group">
          <label>Campus Address</label>
          <input 
            type="text" 
            value={formData.contactInfo?.address || ''}
            onChange={(e) => handleContactChange('address', e.target.value)}
          />
        </div>
        <div className="admin-form-group">
          <label>Phone Number</label>
          <input 
            type="text" 
            value={formData.contactInfo?.phone || ''}
            onChange={(e) => handleContactChange('phone', e.target.value)}
          />
        </div>
        <div className="admin-form-group">
          <label>Email Address</label>
          <input 
            type="email" 
            value={formData.contactInfo?.email || ''}
            onChange={(e) => handleContactChange('email', e.target.value)}
          />
        </div>
        <div className="admin-form-group">
          <label>Office Hours</label>
          <input 
            type="text" 
            value={formData.contactInfo?.officeHours || ''}
            onChange={(e) => handleContactChange('officeHours', e.target.value)}
          />
        </div>
      </div>

      <div className="admin-form-group" style={{ marginBottom: '24px' }}>
        <label>Google Maps Embed URL</label>
        <textarea 
          rows={3}
          name="mapUrl"
          value={formData.mapUrl || ''}
          onChange={handleChange}
        />
        <p style={{fontSize: '0.8rem', color: '#64748B', marginTop: '4px'}}>Paste the src URL from Google Maps Embed (not the whole iframe tag).</p>
      </div>

      <h3 style={{ fontSize: '1.05rem', marginBottom: '12px' }}>Social Media Links</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        <div className="admin-form-group">
          <label>Facebook</label>
          <input 
            type="text" 
            value={formData.socialLinks?.facebook || ''}
            onChange={(e) => handleSocialChange('facebook', e.target.value)}
          />
        </div>
        <div className="admin-form-group">
          <label>Twitter / X</label>
          <input 
            type="text" 
            value={formData.socialLinks?.twitter || ''}
            onChange={(e) => handleSocialChange('twitter', e.target.value)}
          />
        </div>
        <div className="admin-form-group">
          <label>Instagram</label>
          <input 
            type="text" 
            value={formData.socialLinks?.instagram || ''}
            onChange={(e) => handleSocialChange('instagram', e.target.value)}
          />
        </div>
        <div className="admin-form-group">
          <label>LinkedIn</label>
          <input 
            type="text" 
            value={formData.socialLinks?.linkedin || ''}
            onChange={(e) => handleSocialChange('linkedin', e.target.value)}
          />
        </div>
      </div>

      <div style={{marginTop: '32px', padding: '16px', background: '#F8FAFC', borderRadius: '8px', border: '1px dashed #CBD5E1'}}>
        <p style={{fontSize: '0.9rem', color: '#64748B'}}>
          Note: Use direct image URLs (e.g., from Imgur or your existing cloud bucket) for the floating cards and programs.
        </p>
      </div>
    </div>
  );
};

export default ContentEditor;

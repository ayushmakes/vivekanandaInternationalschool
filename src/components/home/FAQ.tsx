import React, { useState } from 'react';
import './FAQ.css';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { content } = useSiteContext();
  const faqs = content.faqs || [];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container faq-container">
        <div className="faq-header">
          <div className="faq-icon-wrapper">
            <HelpCircle size={32} />
          </div>
          <h2 className="section-title text-green-dark">Frequently Asked Questions</h2>
          <p className="faq-subtitle">
            Find answers to common questions about our curriculum, admissions, and campus facilities.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <button 
                className="faq-question" 
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.question}</span>
                <ChevronDown 
                  className={`faq-chevron ${openIndex === index ? 'open' : ''}`} 
                  size={20} 
                />
              </button>
              <div 
                className="faq-answer"
                style={{ 
                  maxHeight: openIndex === index ? '200px' : '0',
                  opacity: openIndex === index ? 1 : 0
                }}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

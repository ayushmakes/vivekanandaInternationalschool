import React, { useEffect } from 'react';
import { useSiteContext } from '../../context/SiteContext';
import Navbar from '../../components/layout/Navbar';
import Hero from '../../components/home/Hero';
import About from '../../components/home/About';
import Programs from '../../components/home/Programs';
import Facilities from '../../components/home/Facilities';
import Testimonials from '../../components/home/Testimonials';
import FAQ from '../../components/home/FAQ';
import Admissions from '../../components/home/Admissions';
import Contact from '../../components/home/Contact';
import Footer from '../../components/layout/Footer';

const Home: React.FC = () => {
  const { content } = useSiteContext();

  useEffect(() => {
    if (content.seoTitle) {
      document.title = content.seoTitle;
    }
    
    if (content.seoDescription) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', content.seoDescription);
    }

    if (content.seoKeywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', content.seoKeywords);
    }
  }, [content.seoTitle, content.seoDescription, content.seoKeywords]);

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Facilities />
        <Testimonials />
        <FAQ />
        <Admissions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;

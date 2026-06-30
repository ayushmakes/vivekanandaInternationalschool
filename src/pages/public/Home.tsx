import React from 'react';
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

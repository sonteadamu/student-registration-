import React from 'react';
import { companyColors } from '../theme/companyTheme';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/layout/Hero';
import CoursesSection from '../components/sections/CoursesSection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Footer from '../components/layout/Footer';

const Home = () => {
  const containerStyle = {
    minHeight: '100vh',
    background: companyColors.brandGradient,
    transition: 'colors 0.3s ease',
  };

  return (
    <div style={containerStyle}>
      <Navbar />
      <Hero />
      <CoursesSection />
      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default Home;
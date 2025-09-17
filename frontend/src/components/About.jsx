import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, Target, Award, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './layout/Navbar';
import { companyColors } from '../theme/companyTheme';
import Footer from './layout/Footer';

const About = () => {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);

  const values = [
    {
      icon: Users,
      title: 'Student-Centered',
      description: 'Every decision we make puts our students first, ensuring personalized learning experiences.',
    },
    {
      icon: Target,
      title: 'Industry-Focused',
      description: 'Our curriculum is designed with input from industry leaders to ensure relevance.',
    },
    {
      icon: Award,
      title: 'Excellence Driven',
      description: 'We maintain the highest standards in education and continuously improve our programs.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We embrace cutting-edge technologies and teaching methodologies.',
    },
  ];

  const containerStyle = {
    minHeight: '100vh',
    background: companyColors.brandGradient,
    transition: 'colors 0.3s ease',
  };

  const heroSectionStyle = {
    position: 'relative',
    paddingTop: '6rem',
    paddingBottom: '4rem',
    overflow: 'hidden',
  };

  const heroOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: isDark 
      ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.4) 0%, rgba(124, 58, 237, 0.4) 100%)'
      : 'linear-gradient(135deg, rgba(30, 58, 138, 0.2) 0%, rgba(124, 58, 237, 0.2) 100%)',
  };

  const heroContentStyle = {
    position: 'relative',
    maxWidth: '80rem',
    margin: '0 auto',
    padding: '0 1rem',
    '@media (min-width: 640px)': {
      padding: '0 1.5rem',
    },
    '@media (min-width: 1024px)': {
      padding: '0 2rem',
    },
  };

  const backLinkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#3b82f6',
    marginBottom: '2rem',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  };

  const heroTitleStyle = {
    fontSize: 'clamp(2rem, 8vw, 4rem)',
    fontWeight: 'bold',
    color: 'white',
    lineHeight: 1.2,
    marginBottom: '1.5rem',
    textAlign: 'center',
  };

  const gradientTextStyle = {
    display: 'block',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  const heroSubtitleStyle = {
    fontSize: '1.25rem',
    color: '#e5e7eb',
    maxWidth: '48rem',
    margin: '0 auto',
    lineHeight: 1.6,
    textAlign: 'center',
  };

  const storySectionStyle = {
    padding: '5rem 0',
    backgroundColor: 'transparent',
  };

  const storyGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '4rem',
    alignItems: 'center',
    '@media (min-width: 1024px)': {
      gridTemplateColumns: '1fr 1fr',
    },
  };

  const storyTitleStyle = {
    fontSize: 'clamp(1.875rem, 6vw, 2.25rem)',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1.5rem',
  };

  const storyTextStyle = {
    color: '#e5e7eb',
    fontSize: '1.125rem',
    lineHeight: 1.6,
    marginBottom: '1.5rem',
  };

  const timelineCardStyle = {
    position: 'relative',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '1rem',
    padding: '2rem',
    overflow: 'hidden',
  };

  const timelineOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
  };

  const timelineYearStyle = {
    fontSize: '3.75rem',
    fontWeight: 'bold',
    color: 'white',
    textShadow: '0 0 12px rgba(0,0,0,0.25)',
    marginBottom: '1rem',
  };

  const valuesSectionStyle = {
    padding: '5rem 0',
    backgroundColor: 'transparent',
  };

  const valuesGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '2rem',
    '@media (min-width: 768px)': {
      gridTemplateColumns: '1fr 1fr',
    },
  };

  const valueCardStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '1rem',
    padding: '2rem',
    height: '100%',
    transition: 'all 0.3s ease',
  };

  const valueIconStyle = {
    padding: '0.75rem',
    borderRadius: '0.75rem',
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
    width: 'fit-content',
  };

  const ctaSectionStyle = {
    padding: '5rem 0',
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    position: 'relative',
    overflow: 'hidden',
  };

  const ctaOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  };

  const ctaContentStyle = {
    position: 'relative',
    maxWidth: '64rem',
    margin: '0 auto',
    padding: '0 1rem',
    textAlign: 'center',
  };

  const ctaTitleStyle = {
    fontSize: 'clamp(1.875rem, 6vw, 2.25rem)',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1.5rem',
  };

  const ctaTextStyle = {
    fontSize: '1.25rem',
    color: '#dbeafe',
    marginBottom: '2rem',
    lineHeight: 1.6,
  };

  const ctaButtonsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    justifyContent: 'center',
    alignItems: 'center',
    '@media (min-width: 640px)': {
      flexDirection: 'row',
    },
  };

  const primaryButtonStyle = {
    padding: '1rem 2rem',
    backgroundColor: 'white',
    color: '#2563eb',
    fontWeight: 600,
    borderRadius: '0.75rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    textDecoration: 'none',
    display: 'inline-block',
  };

  const secondaryButtonStyle = {
    padding: '1rem 2rem',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    fontWeight: 600,
    borderRadius: '0.75rem',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'inline-block',
  };

  return (
    <div style={containerStyle}>
      <Navbar />
      
      {/* Hero Section */}
      <section style={heroSectionStyle}>
        <div style={heroOverlayStyle} />
        
        <div style={heroContentStyle}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/"
              style={backLinkStyle}
              onMouseEnter={(e) => e.target.style.color = '#1d4ed8'}
              onMouseLeave={(e) => e.target.style.color = '#3b82f6'}
            >
              <ArrowLeft style={{ width: '1rem', height: '1rem' }} />
              <span>Back to Home</span>
            </Link>
            
            <h1 style={heroTitleStyle}>
              About
              <span style={gradientTextStyle}> Qemer</span>
            </h1>
            <p style={heroSubtitleStyle}>
              Transforming lives through technology education since 2020
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section style={storySectionStyle}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
          <div style={storyGridStyle}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={storyTitleStyle}>Our Story</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={storyTextStyle}>
                  Qemer Software Tech Training Center was born from a simple belief: 
                  that everyone deserves access to high-quality technology education 
                  that can transform their career and life.
                </p>
                <p style={storyTextStyle}>
                  Founded by industry veterans who saw the gap between traditional 
                  education and industry needs, we've built a learning ecosystem 
                  that bridges theory with practical, hands-on experience.
                </p>
                <p style={storyTextStyle}>
                  Today, we're proud to have trained over 10,000 students who are 
                  now working at leading tech companies worldwide, building the 
                  future one line of code at a time.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div style={timelineCardStyle}>
                <div style={timelineOverlayStyle} />
                <div style={{ position: 'relative' }}>
                  <div style={timelineYearStyle}>2020</div>
                  <div style={{ fontSize: '1.25rem', color: isDark ? 'white' : '#111827', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Founded with a Vision
                  </div>
                  <div style={{ color: isDark ? '#d1d5db' : '#6b7280' }}>
                    Started with 50 students and a dream to democratize tech education
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section style={valuesSectionStyle}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 style={storyTitleStyle}>Our Core Values</h2>
            <p style={{ ...heroSubtitleStyle, maxWidth: '48rem', margin: '0 auto' }}>
              These principles guide everything we do and shape the learning 
              experience we provide to our students.
            </p>
          </motion.div>

          <div style={valuesGridStyle}>
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <div 
                    style={valueCardStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                      <motion.div
                        style={valueIconStyle}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
                      </motion.div>
                      <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.75rem' }}>
                          {value.title}
                        </h3>
                        <p style={{ color: '#e5e7eb', lineHeight: 1.6 }}>
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={ctaSectionStyle}>
        <div style={ctaOverlayStyle} />
        <div style={ctaContentStyle}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 style={ctaTitleStyle}>
              Ready to Start Your Journey?
            </h2>
            <p style={ctaTextStyle}>
              Join thousands of students who have transformed their careers with Qemer. 
              Your future in tech starts here.
            </p>
            <div style={ctaButtonsStyle}>
              <Link to="/courses" style={{ textDecoration: 'none' }}>
                <motion.div
                  style={secondaryButtonStyle}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                >
                  Browse Courses
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingShape from '../ui/FloatingShape';
import { companyColors } from '../../theme/companyTheme';

const Hero = () => {
  const features = [
    { icon: Sparkles, text: 'Interactive Learning' },
    { icon: Zap, text: 'Fast Track Courses' },
    { icon: Target, text: 'Career Focused' },
  ];

  const sectionStyle = {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    background: companyColors.brandGradient,
  };

  const containerStyle = {
    position: 'relative',
    zIndex: 10,
    maxWidth: '72rem',
    margin: '0 auto',
    padding: '0 1rem',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: 'clamp(2rem, 8vw, 4.5rem)',
    fontWeight: 'bold',
    color: 'white',
    lineHeight: 1.2,
    marginBottom: '2rem',
  };

  const gradientTextStyle = {
    display: 'block',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    animation: 'glow 2s ease-in-out infinite alternate',
  };

  const subtitleStyle = {
    fontSize: 'clamp(1rem, 4vw, 1.5rem)',
    color: '#d1d5db',
    maxWidth: '48rem',
    margin: '0 auto 2rem auto',
    lineHeight: 1.6,
  };

  const featuresContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1.5rem',
    margin: '2rem 0',
  };

  const featureStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '9999px',
    color: 'white',
    fontWeight: 500,
    transition: 'transform 0.2s ease',
  };

  const ctaContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '2rem 0',
    '@media (min-width: 640px)': {
      flexDirection: 'row',
    },
  };

  const primaryButtonStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '1rem 2rem',
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    color: 'white',
    fontWeight: 600,
    borderRadius: '0.75rem',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    transition: 'transform 0.2s ease',
    textDecoration: 'none',
  };

  const secondaryButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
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
  };

  const statsContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    marginTop: '4rem',
    maxWidth: '32rem',
    margin: '4rem auto 0 auto',
  };

  const statStyle = {
    textAlign: 'center',
  };

  const statNumberStyle = {
    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '0.25rem',
  };

  const statLabelStyle = {
    color: '#9ca3af',
    fontSize: '0.875rem',
  };

  // Keyframes for glow animation
  const glowKeyframes = `
    @keyframes glow {
      0% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
      100% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
    }
  `;

  return (
    <>
      <style>{glowKeyframes}</style>
      <section style={sectionStyle}>
        <FloatingShape />
        
        {/* Animated background particles */}
        <div style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                backgroundColor: '#60a5fa',
                borderRadius: '50%',
                opacity: 0.3,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div style={containerStyle}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main heading */}
            <motion.h1
              style={headingStyle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Unlock Your
              <span style={gradientTextStyle}>
                Digital Future
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              style={subtitleStyle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Master cutting-edge technologies with hands-on projects, expert mentorship, 
              and industry-ready skills at Qemer Software Tech Training Center.
            </motion.p>

            {/* Feature highlights */}
            <motion.div
              style={featuresContainerStyle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    style={featureStyle}
                    whileHover={{ scale: 1.05 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Icon size={20} color="#60a5fa" />
                    <span>{feature.text}</span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              style={ctaContainerStyle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Link to="/courses" style={{ textDecoration: 'none' }}>
                <motion.div
                  style={primaryButtonStyle}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>Start Learning Today</span>
                    <ArrowRight size={20} />
                  </span>
                  <motion.div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
                      transform: 'translateX(100%)',
                    }}
                    whileHover={{ transform: 'translateX(0%)' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>

              <Link to="/about" style={{ textDecoration: 'none' }}>
                <motion.div
                  style={secondaryButtonStyle}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.div>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              style={statsContainerStyle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {[
                { number: '10K+', label: 'Students' },
                { number: '50+', label: 'Courses' },
                { number: '95%', label: 'Success Rate' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  style={statStyle}
                  whileHover={{ scale: 1.1 }}
                >
                  <div style={statNumberStyle}>
                    {stat.number}
                  </div>
                  <div style={statLabelStyle}>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
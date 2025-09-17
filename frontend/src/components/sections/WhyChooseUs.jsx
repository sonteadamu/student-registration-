import React, { useState } from 'react';
import { companyColors } from '../../theme/companyTheme';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Trophy, BookOpen, Headphones } from 'lucide-react';

const WhyChooseUs = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const features = [
    {
      icon: Award,
      title: 'Industry Certified',
      description: 'Get certificates recognized by top tech companies worldwide',
      color: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    },
    {
      icon: Users,
      title: 'Expert Mentors',
      description: 'Learn from professionals with 10+ years of industry experience',
      color: 'linear-gradient(135deg, #60a5fa 0%, #6366f1 100%)',
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Study at your own pace with 24/7 access to course materials',
      color: 'linear-gradient(135deg, #34d399 0%, #059669 100%)',
    },
    {
      icon: Trophy,
      title: '95% Success Rate',
      description: 'Our graduates land jobs at top companies within 6 months',
      color: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 100%)',
    },
    {
      icon: BookOpen,
      title: 'Hands-on Projects',
      description: 'Build real-world projects that showcase your skills to employers',
      color: 'linear-gradient(135deg, #f87171 0%, #fb7185 100%)',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Get help whenever you need it with our dedicated support team',
      color: 'linear-gradient(135deg, #22d3ee 0%, #14b8a6 100%)',
    },
  ];

  const sectionStyle = {
    padding: '5rem 0',
    background: companyColors.brandGradient,
    position: 'relative',
    overflow: 'hidden',
  };

  const darkModeStyle = {};

  const backgroundDecorationStyle = {
    position: 'absolute',
    inset: 0,
  };

  const floatingShapeStyle = (delay) => ({
    position: 'absolute',
    width: '18rem',
    height: '18rem',
    borderRadius: '50%',
    filter: 'blur(40px)',
    opacity: 0.2,
    mixBlendMode: 'multiply',
    animation: `float 6s ease-in-out infinite`,
    animationDelay: delay,
  });

  const containerStyle = {
    position: 'relative',
    maxWidth: '80rem',
    margin: '0 auto',
    padding: '0 1rem',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '4rem',
  };

  const titleStyle = {
    fontSize: 'clamp(2rem, 6vw, 3rem)',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1.5rem',
  };

  const gradientTextStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  const subtitleStyle = {
    fontSize: '1.25rem',
    color: '#e5e7eb',
    maxWidth: '48rem',
    margin: '0 auto',
    lineHeight: 1.6,
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '1rem',
    padding: '2rem',
    height: '100%',
    transition: 'all 0.5s ease',
    position: 'relative',
    overflow: 'hidden',
  };

  const iconContainerStyle = (color) => ({
    width: '4rem',
    height: '4rem',
    borderRadius: '0.75rem',
    background: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
    transition: 'transform 0.5s ease',
  });

  const cardTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem',
  };

  const cardDescriptionStyle = {
    color: '#e5e7eb',
    lineHeight: 1.6,
  };

  const statsContainerStyle = {
    marginTop: '5rem',
    textAlign: 'center',
  };

  const statsCardStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '1rem',
    padding: '2rem',
    maxWidth: '64rem',
    margin: '0 auto',
  };

  const statsHeaderStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '2rem',
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '2rem',
  };

  const statStyle = {
    textAlign: 'center',
  };

  const statNumberStyle = {
    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
    fontWeight: 'bold',
    color: 'white',
    textShadow: '0 0 12px rgba(0,0,0,0.25)',
    marginBottom: '0.5rem',
  };

  const statLabelStyle = {
    color: '#e5e7eb',
    fontSize: '0.875rem',
  };

  // Keyframes for float animation
  const floatKeyframes = `
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
  `;

  return (
    <>
      <style>{floatKeyframes}</style>
      <section style={{ ...sectionStyle, ...darkModeStyle }}>
        {/* Background decoration */}
        <div style={backgroundDecorationStyle}>
          <div style={{
            ...floatingShapeStyle('0s'),
            top: 0,
            left: '25%',
            background: '#ddd6fe',
          }} />
          <div style={{
            ...floatingShapeStyle('2s'),
            top: 0,
            right: '25%',
            background: '#c7d2fe',
          }} />
          <div style={{
            ...floatingShapeStyle('4s'),
            bottom: 0,
            left: '33%',
            background: '#fce7f3',
          }} />
        </div>

        <div style={containerStyle}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={headerStyle}
          >
            <h2 style={titleStyle}>
              Why Choose
              <span style={gradientTextStyle}> Qemer?</span>
            </h2>
            <p style={subtitleStyle}>
              We're not just another training center. We're your partners in building 
              a successful tech career with proven methods and industry connections.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
            style={gridStyle}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  style={cardStyle}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {/* Icon with gradient background */}
                  <motion.div
                    style={iconContainerStyle(feature.color)}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon size={32} color="white" />
                  </motion.div>

                  {/* Content */}
                  <h3 style={cardTitleStyle}>
                    {feature.title}
                  </h3>
                  <p style={cardDescriptionStyle}>
                    {feature.description}
                  </p>

                  {/* Animated border on hover */}
                  {hoveredCard === index && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.2 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '1rem',
                        background: feature.color,
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom stats section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={statsContainerStyle}
          >
            <div style={statsCardStyle}>
              <h3 style={statsHeaderStyle}>
                Join Thousands of Successful Graduates
              </h3>
              <div style={statsGridStyle}>
                {[
                  { number: '10,000+', label: 'Students Trained' },
                  { number: '95%', label: 'Job Placement Rate' },
                  { number: '500+', label: 'Partner Companies' },
                  { number: '4.9/5', label: 'Student Rating' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    style={statStyle}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div style={statNumberStyle}>
                      {stat.number}
                    </div>
                    <div style={statLabelStyle}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
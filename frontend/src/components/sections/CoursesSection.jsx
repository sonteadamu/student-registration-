import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Video, TrendingUp, Database, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import SkeletonLoader from '../ui/SkeletonLoader';
import { companyColors } from '../../theme/companyTheme';

const CoursesSection = () => {
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const courses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      description: 'Master React, Node.js, and modern web technologies',
      icon: Code,
      color: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
      duration: '12 weeks',
      level: 'Beginner to Advanced',
      students: '2.5K+',
    },
    {
      id: 2,
      title: 'UI/UX Design Mastery',
      description: 'Create stunning user experiences with Figma and Adobe',
      icon: Palette,
      color: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      duration: '8 weeks',
      level: 'Intermediate',
      students: '1.8K+',
    },
    {
      id: 3,
      title: 'Video Production & Editing',
      description: 'Professional video editing with Premiere Pro & After Effects',
      icon: Video,
      color: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
      duration: '10 weeks',
      level: 'Beginner',
      students: '1.2K+',
    },
    {
      id: 4,
      title: 'Digital Marketing Pro',
      description: 'SEO, Social Media, and Content Marketing strategies',
      icon: TrendingUp,
      color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      duration: '6 weeks',
      level: 'All Levels',
      students: '3.1K+',
    },
    {
      id: 5,
      title: 'Database Management',
      description: 'SQL, NoSQL, and modern database technologies',
      icon: Database,
      color: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
      duration: '8 weeks',
      level: 'Intermediate',
      students: '950+',
    },
    {
      id: 6,
      title: 'Mobile App Development',
      description: 'Build iOS and Android apps with React Native',
      icon: Smartphone,
      color: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
      duration: '14 weeks',
      level: 'Advanced',
      students: '1.5K+',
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
    padding: '1.5rem',
    height: '100%',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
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
    transition: 'transform 0.3s ease',
  });

  const cardTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '0.75rem',
  };

  const cardDescriptionStyle = {
    color: '#e5e7eb',
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  };

  const detailsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  };

  const detailRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.875rem',
  };

  const detailLabelStyle = {
    color: '#d1d5db',
  };

  const detailValueStyle = {
    color: 'white',
    fontWeight: 500,
  };

  const buttonStyle = (color) => ({
    width: '100%',
    padding: '0.75rem',
    borderRadius: '0.75rem',
    background: color,
    color: 'white',
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'block',
    textAlign: 'center',
  });

  const bottomCtaStyle = {
    textAlign: 'center',
    marginTop: '4rem',
  };

  const bottomTextStyle = {
    color: '#e5e7eb',
    marginBottom: '1.5rem',
  };

  const contactButtonStyle = {
    padding: '0.75rem 2rem',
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

  if (loading) {
    return (
      <section style={sectionStyle}>
        <div style={containerStyle}>
          <div style={headerStyle}>
            <SkeletonLoader className="w-64 mx-auto mb-4" lines={1} />
            <SkeletonLoader className="w-96 mx-auto" lines={2} />
          </div>
          <div style={gridStyle}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={cardStyle}>
                <SkeletonLoader lines={4} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="courses" style={{ ...sectionStyle, ...darkModeStyle }}>
      <div style={backgroundDecorationStyle} />
      
      <div style={containerStyle}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={headerStyle}
        >
          <h2 style={titleStyle}>
            Transform Your
            <span style={gradientTextStyle}> Career</span>
          </h2>
          <p style={subtitleStyle}>
            Choose from our comprehensive range of courses designed by industry experts 
            to give you the skills that matter in today's digital world.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
          style={gridStyle}
        >
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={cardStyle}
                onMouseEnter={() => setHoveredCard(course.id)}
                onMouseLeave={() => setHoveredCard(null)}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                }}
              >
                {/* Course icon with gradient background */}
                <motion.div
                  style={iconContainerStyle(course.color)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon size={32} color="white" />
                </motion.div>

                {/* Course content */}
                <h3 style={cardTitleStyle}>
                  {course.title}
                </h3>
                <p style={cardDescriptionStyle}>
                  {course.description}
                </p>

                {/* Course details */}
                <div style={detailsStyle}>
                  <div style={detailRowStyle}>
                    <span style={detailLabelStyle}>Duration:</span>
                    <span style={detailValueStyle}>{course.duration}</span>
                  </div>
                  <div style={detailRowStyle}>
                    <span style={detailLabelStyle}>Level:</span>
                    <span style={detailValueStyle}>{course.level}</span>
                  </div>
                  <div style={detailRowStyle}>
                    <span style={detailLabelStyle}>Students:</span>
                    <span style={detailValueStyle}>{course.students}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link to="/courses" style={{ textDecoration: 'none' }}>
                  <motion.button
                    style={buttonStyle(course.color)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Course
                  </motion.button>
                </Link>

                {/* Hover effect overlay */}
                {hoveredCard === course.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '1rem',
                      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                      pointerEvents: 'none',
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={bottomCtaStyle}
        >
          <p style={bottomTextStyle}>
            Can't find what you're looking for?
          </p>
          <Link to="/about" style={{ textDecoration: 'none' }}>
            <motion.div
              style={contactButtonStyle}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us for Custom Training
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesSection;
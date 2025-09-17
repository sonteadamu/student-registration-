import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', color: '#3b82f6' },
    { icon: Twitter, href: '#', color: '#0ea5e9' },
    { icon: Instagram, href: '#', color: '#ec4899' },
    { icon: Linkedin, href: '#', color: '#2563eb' },
  ];

  const quickLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/#courses' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Contact', path: '/contact' },
  ];

  const contactInfo = [
    { icon: Mail, text: 'info@qemer.tech' },
    { icon: Phone, text: '+1 (555) 123-4567' },
    { icon: MapPin, text: 'Tech Hub, Innovation District' },
  ];

  const footerStyle = {
    background: '#0f172a',
    color: 'white',
    position: 'relative',
    overflow: 'hidden',
  };

  const backgroundDecorationStyle = {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
  };

  const containerStyle = {
    position: 'relative',
    maxWidth: '80rem',
    margin: '0 auto',
    padding: '4rem 1rem',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  };

  const brandSectionStyle = {
    gridColumn: 'span 2',
    '@media (max-width: 1024px)': {
      gridColumn: 'span 1',
    },
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
    textDecoration: 'none',
  };

  const logoIconStyle = {
    padding: '0.75rem',
    borderRadius: '0.75rem',
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    color: 'white',
    transition: 'transform 0.5s ease',
  };

  const logoTextStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  const brandDescriptionStyle = {
    color: '#d1d5db',
    fontSize: '1.125rem',
    lineHeight: 1.6,
    marginBottom: '1.5rem',
    maxWidth: '28rem',
  };

  const socialContainerStyle = {
    display: 'flex',
    gap: '1rem',
  };

  const socialLinkStyle = {
    padding: '0.75rem',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '0.75rem',
    color: '#9ca3af',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
  };

  const sectionTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    color: 'white',
  };

  const linkListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  };

  const linkStyle = {
    color: '#d1d5db',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    display: 'inline-block',
    transform: 'translateX(0)',
  };

  const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1rem',
  };

  const contactIconStyle = {
    color: '#60a5fa',
  };

  const contactTextStyle = {
    color: '#d1d5db',
  };

  const bottomSectionStyle = {
    borderTop: '1px solid #374151',
    marginTop: '3rem',
    paddingTop: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    '@media (min-width: 768px)': {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
  };

  const copyrightStyle = {
    color: '#9ca3af',
    fontSize: '0.875rem',
  };

  const bottomLinksStyle = {
    display: 'flex',
    gap: '1.5rem',
    marginTop: '1rem',
    '@media (min-width: 768px)': {
      marginTop: 0,
    },
  };

  const bottomLinkStyle = {
    color: '#9ca3af',
    fontSize: '0.875rem',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  };

  return (
    <footer style={footerStyle}>
      <div style={backgroundDecorationStyle} />
      
      <div style={containerStyle}>
        <div style={gridStyle}>
          {/* Brand section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={brandSectionStyle}
          >
            <Link to="/" style={logoStyle}>
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                style={logoIconStyle}
              >
                <GraduationCap size={32} />
              </motion.div>
              <span style={logoTextStyle}>Qemer</span>
            </Link>
            <p style={brandDescriptionStyle}>
              Empowering the next generation of tech professionals through 
              innovative training programs and hands-on learning experiences.
            </p>
            <div style={socialContainerStyle}>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    style={socialLinkStyle}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -2,
                      color: social.color,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 style={sectionTitleStyle}>Quick Links</h3>
            <div style={linkListStyle}>
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  style={linkStyle}
                  onMouseEnter={(e) => {
                    e.target.style.color = 'white';
                    e.target.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#d1d5db';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 style={sectionTitleStyle}>Contact Info</h3>
            <div>
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <div key={index} style={contactItemStyle}>
                    <Icon size={20} style={contactIconStyle} />
                    <span style={contactTextStyle}>{contact.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={bottomSectionStyle}
        >
          <p style={copyrightStyle}>
            © {new Date().getFullYear()} Qemer Software Tech Training Center. All rights reserved.
          </p>
          <div style={bottomLinksStyle}>
            <a 
              href="#" 
              style={bottomLinkStyle}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              style={bottomLinkStyle}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              style={bottomLinkStyle}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Cookie Policy
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
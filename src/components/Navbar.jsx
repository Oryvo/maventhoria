import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-container">
        {/* Logo */}
        <motion.div
          className="navbar-logo"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <a href="#home">
            <span className="logo-text">Maventhoria</span>
            <span className="logo-tagline">Stories Home</span>
          </a>
        </motion.div>

        {/* Desktop Menu */}
        <motion.ul
          className="navbar-menu desktop"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {menuItems.map((item) => (
            <motion.li key={item.label} variants={itemVariants}>
              <a href={item.href} className="menu-link">
                {item.label}
              </a>
            </motion.li>
          ))}
          <motion.li variants={itemVariants}>
            <button className="btn btn-primary btn-sm">Start Your Journey</button>
          </motion.li>
        </motion.ul>

        {/* Mobile Menu Button */}
        <motion.button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>

        {/* Mobile Menu */}
        <motion.div
          className={`navbar-menu-mobile ${isOpen ? 'open' : ''}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            height: isOpen ? 'auto' : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <ul className="mobile-menu-list">
            {menuItems.map((item) => (
              <motion.li
                key={item.label}
                whileHover={{ x: 5 }}
                onClick={() => setIsOpen(false)}
              >
                <a href={item.href} className="mobile-menu-link">
                  {item.label}
                </a>
              </motion.li>
            ))}
            <motion.li whileHover={{ x: 5 }}>
              <button className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                Start Your Journey
              </button>
            </motion.li>
          </ul>
        </motion.div>
      </div>
    </motion.nav>
  );
}

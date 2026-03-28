import { motion } from 'framer-motion';
import { Share2, ExternalLink, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const socialLinks = [
    { icon: Share2, label: 'LinkedIn', href: '#' },
    { icon: ExternalLink, label: 'Twitter', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Brand */}
          <motion.div className="footer-section footer-brand" variants={itemVariants}>
            <h3 className="footer-title">Maventhoria</h3>
            <p className="footer-tagline">Where Every Story Finds Its Home</p>
            <p className="footer-description">
              Guiding authors from manuscript to published success with expertise, elegance,
              and unwavering support.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div className="footer-section" variants={itemVariants}>
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div className="footer-section" variants={itemVariants}>
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li>
                <a href="#services">Ghostwriting</a>
              </li>
              <li>
                <a href="#services">Developmental Editing</a>
              </li>
              <li>
                <a href="#services">Publishing</a>
              </li>
              <li>
                <a href="#services">Design & Formatting</a>
              </li>
              <li>
                <a href="#services">Promotion</a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div className="footer-section footer-contact" variants={itemVariants}>
            <h4 className="footer-heading">Connect</h4>
            <p>hello@maventhoria.com</p>
            <div className="social-links">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="social-link"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="footer-divider" />
          <p className="footer-copyright">
            © {currentYear} Maventhoria. All rights reserved. Crafted with literary love.
          </p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
          </div>
        </motion.div>

        {/* Final Message */}
        <motion.div
          className="footer-closing"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p>
            <em>"The end of one chapter is the beginning of another."</em>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

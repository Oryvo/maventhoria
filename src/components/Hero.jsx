import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const leftPanelVariants = {
    hidden: { x: -40, opacity: 0, rotateY: 20 },
    visible: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: { duration: 1.2, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const rightPanelVariants = {
    hidden: { x: 40, opacity: 0, rotateY: -20 },
    visible: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: { duration: 1.2, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const centerContentVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, delay: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="hero">
      {/* Background decorative elements */}
      <motion.div
        className="hero-bg-accent top-left"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
      />
      <motion.div
        className="hero-bg-accent bottom-right"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.4 }}
      />

      <div className="hero-wrapper">
        {/* Left Panel */}
        <motion.div
          className="hero-panel left"
          variants={leftPanelVariants}
          initial="hidden"
          animate="visible"
          style={{ perspective: 1200 }}
        >
          <div className="panel-inner">
            <div className="panel-decoration top">✦</div>
            <h2 className="panel-subtitle">Welcome to</h2>
            <div className="panel-divider" />
          </div>
        </motion.div>

        {/* Center Content */}
        <motion.div
          className="hero-center"
          variants={centerContentVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-mark">✦</div>
          <h1 className="hero-title">Maventhoria</h1>
          <p className="hero-tagline">Where Every Story Finds Its Home</p>

          <div className="hero-divider" />

          <p className="hero-description">
            A full-service editorial and publishing partner for authors who believe their story deserves
            to be told with elegance, expertise, and care.
          </p>

          <div className="hero-ctas">
            <button className="btn btn-hero btn-primary">Begin Your Journey</button>
            <button className="btn btn-hero btn-secondary">Our Services</button>
          </div>
        </motion.div>

        {/* Right Panel */}
        <motion.div
          className="hero-panel right"
          variants={rightPanelVariants}
          initial="hidden"
          animate="visible"
          style={{ perspective: 1200 }}
        >
          <div className="panel-inner">
            <div className="panel-decoration bottom">✦</div>
            <h2 className="panel-subtitle">Your Story</h2>
            <div className="panel-divider" />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="hero-scroll-indicator"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <ChevronDown size={20} />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}

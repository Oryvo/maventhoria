import { motion } from 'framer-motion';
import './About.css';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: i * 0.15,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section id="about" className="about section">
      <div className="about-topography">
        <div className="about-mark top-left">✦</div>
        <div className="about-mark bottom-right">✧</div>
      </div>

      <div className="container about-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="about-main"
        >
          {/* Left Column - Author's Note */}
          <div className="about-left">
            <motion.div className="about-header" variants={textVariants}>
              <span className="about-label">About Maventhoria</span>
              <h2>Our Story in Every Chapter</h2>
            </motion.div>

            <motion.div className="about-body" variants={containerVariants}>
              <motion.p className="about-intro" variants={textVariants}>
                <span className="drop-cap">M</span>aventhoria was founded on a singular belief: 
                every story deserves to be heard, and every voice has inherent value. 
                We're not just a publishing partner—we're literary custodians who understand 
                the sacred work of transforming words into worlds.
              </motion.p>

              <motion.p className="about-text" variants={textVariants}>
                For over a decade, we've walked alongside hundreds of authors through their most 
                vulnerable and triumphant moments. From the blank page to bestseller lists, 
                we've learned what separates exceptional stories from mere words: partnership, 
                expertise, and unwavering belief in your vision.
              </motion.p>

              <motion.p className="about-text" variants={textVariants}>
                Every manuscript that passes through our hands receives the attention it deserves. 
                We treat your work not as a transaction, but as a legacy—because great literature 
                changes readers, and great readers deserve great stories.
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column - Visual Stats & Credentials */}
          <div className="about-right">
            {/* Featured Stat Card */}
            <motion.div 
              className="about-feature-card"
              variants={cardVariants}
            >
              <div className="feature-content">
                <div className="feature-text">
                  <h3>Our Legacy</h3>
                  <p>Crafting stories readers never forget</p>
                </div>
              </div>
              <div className="feature-accent">✦</div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
              className="about-stats"
              variants={containerVariants}
            >
              {[
                { number: '500+', label: 'Authors', desc: 'Published & Thriving' },
                { number: '15+', label: 'Years', desc: 'of Excellence' },
                { number: '10M+', label: 'Readers', desc: 'Worldwide' },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  className="stat-card"
                  variants={statVariants}
                  custom={i}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-desc">{stat.desc}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Values Highlight */}
            <motion.div 
              className="about-values"
              variants={textVariants}
            >
              <h4>Why Authors Choose Us</h4>
              <ul>
                <li>Personalized editorial guidance</li>
                <li>Industry-leading production quality</li>
                <li>Strategic marketing & distribution</li>
                <li>Long-term author advocacy</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Closing Statement */}
        <motion.div 
          className="about-closer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p>
            In the pages of your story lies the power to inspire, challenge, and transform. 
            We're honored to help you share it with the world.
          </p>
          <div className="closer-mark">✧</div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import './Testimonials.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote:
        'Maventhoria transformed my manuscript from rough draft to published masterpiece. Their editorial guidance was invaluable.',
      author: 'Margaret Chen',
      title: 'Author, "The Garden of Forgotten Words"',
      highlight: true,
      marginNote: '★ Standout Partner',
    },
    {
      id: 2,
      quote:
        'Working with Maventhoria felt less like a business transaction and more like collaborating with fellow storytellers. They understood my vision completely.',
      author: 'James Mitchell',
      title: 'Author, "Echoes in the Cities"',
      marginNote: 'True Partnership',
    },
    {
      id: 3,
      quote:
        'From ghostwriting to final blurb, Maventhoria provided every service I needed. Their professionalism and care made all the difference.',
      author: 'Dr. Elena Rodriguez',
      title: 'Author, "The Science of Stories"',
      marginNote: 'Full-Service Excellence',
    },
    {
      id: 4,
      quote:
        'I was overwhelmed with the publishing process until I found Maventhoria. They guided me with expertise and warmth every step of the way.',
      author: 'Thomas Wright',
      title: 'Author, "Timeless"',
      highlight: true,
      marginNote: '★ Life-Changing',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const testimonialVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="testimonials" className="testimonials section">
      <div className="testimonials-topography">
        <div className="testimonials-mark">✦</div>
      </div>

      <div className="container testimonials-container">
        <motion.div
          className="testimonials-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.span className="section-label" variants={testimonialVariants}>
            Voices of Success
          </motion.span>

          <motion.h2 className="section-title" variants={testimonialVariants}>
            What Our Authors Say
          </motion.h2>

          <motion.p className="testimonials-intro" variants={testimonialVariants}>
            Real testimonials from real authors who've published their dreams with Maventhoria.
          </motion.p>
        </motion.div>

        <motion.div
          className="testimonials-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className={`testimonial-excerpt ${testimonial.highlight ? 'highlighted' : ''}`}
              variants={testimonialVariants}
              whileHover="hover"
            >
              {/* Left Margin Note */}
              <div className="margin-note-left">
                {testimonial.marginNote}
              </div>

              {/* Testimonial Card */}
              <div className="excerpt-paper">
                {/* Page indicator */}
                <div className="page-indicator">
                  <span className="page-icon">✦</span>
                </div>

                {/* Quote Mark */}
                <div className="quote-mark">"</div>

                {/* Main Quote */}
                <blockquote className="testimonial-quote">
                  {testimonial.quote}
                </blockquote>

                {/* Author Info */}
                <div className="testimonial-footer">
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.author}</h4>
                    <p className="author-title">{testimonial.title}</p>
                  </div>
                  <div className="footer-accent">✧</div>
                </div>

                {/* Corner marks */}
                <div className="excerpt-corner top-left">⌐</div>
                <div className="excerpt-corner top-right">⌐</div>
              </div>

              {/* Highlight bar for featured testimonials */}
              {testimonial.highlight && <div className="highlight-bar"></div>}
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial CTA */}
        <motion.div
          className="testimonials-closing"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p>Join these voices. Your publishing journey starts here.</p>
          <div className="closing-accent">✦</div>
        </motion.div>
      </div>
    </section>
  );
}

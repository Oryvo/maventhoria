import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Mail, User, MessageSquare } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate form
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', service: '', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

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
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const successVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="contact-header"
        >
          <motion.span className="section-label" variants={itemVariants}>
            Next Chapter Awaits
          </motion.span>

          <motion.h2 className="section-title" variants={itemVariants}>
            Let's Write Your Story Together
          </motion.h2>

          <motion.p className="contact-intro" variants={itemVariants}>
            Share your manuscript vision with us. We'll respond within 24 hours to discuss 
            how Maventhoria can transform your work into a published reality.
          </motion.p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-form-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  className="contact-form card"
                  onSubmit={handleSubmit}
                  variants={itemVariants}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {/* Name Field */}
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      <User size={18} />
                      <span>Your Name</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Sarah Mitchell"
                      className="form-input"
                      required
                    />
                    <div className="form-line" />
                  </div>

                  {/* Email Field */}
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      <Mail size={18} />
                      <span>Email Address</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sarah@example.com"
                      className="form-input"
                      required
                    />
                    <div className="form-line" />
                  </div>

                  {/* Service Select */}
                  <div className="form-group">
                    <label htmlFor="service" className="form-label">
                      <span>Service of Interest</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="form-input form-select"
                    >
                      <option value="">Select a service...</option>
                      <option value="ghostwriting">Ghostwriting</option>
                      <option value="editing">Developmental Editing</option>
                      <option value="line-editing">Line & Copy Editing</option>
                      <option value="proofreading">Proofreading</option>
                      <option value="publishing">Publishing Strategy</option>
                      <option value="formatting">Formatting & Design</option>
                      <option value="consultation">Initial Consultation</option>
                    </select>
                    <div className="form-line" />
                  </div>

                  {/* Message Field */}
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      <MessageSquare size={18} />
                      <span>Your Message</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your manuscript and your goals..."
                      className="form-input form-textarea"
                      required
                      rows="5"
                    />
                    <div className="form-line" />
                  </div>

                  <motion.button
                    type="submit"
                    className="btn btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Inquiry
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  className="contact-success card"
                  variants={successVariants}
                >
                  <motion.div
                    className="success-icon"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  >
                    <CheckCircle size={64} />
                  </motion.div>

                  <h3 className="success-title">Message Received!</h3>
                  <p className="success-message">
                    Thank you for reaching out, <span>{formData.name}</span>.
                  </p>
                  <p className="success-text">
                    We've received your inquiry and will respond within 24 hours at{' '}
                    <span>{formData.email}</span>.
                  </p>

                  <motion.div
                    className="success-decoration"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    ✨
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="contact-info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
          >
            <motion.div className="contact-info-card" variants={itemVariants}>
              <h4>Email</h4>
              <p>hello@maventhoria.com</p>
            </motion.div>

            <motion.div className="contact-info-card" variants={itemVariants}>
              <h4>Hours</h4>
              <p>Monday – Friday</p>
              <p>9 AM – 6 PM EST</p>
            </motion.div>

            <motion.div className="contact-info-card" variants={itemVariants}>
              <h4>Response Time</h4>
              <p>We typically respond within 24 business hours.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

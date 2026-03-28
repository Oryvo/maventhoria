import { motion } from 'framer-motion';
import {
  Pen,
  BookOpen,
  Sparkles,
  CheckCircle,
  Zap,
  Layers,
  Eye,
  MessageSquare,
  Lightbulb,
} from 'lucide-react';
import './ServicesBento.css';

export default function ServicesBento() {
  // Services with size properties for bento layout
  const services = [
    {
      id: 1,
      title: 'Ghostwriting',
      description: 'We bring your story to life when you need an expert hand.',
      icon: Pen,
      size: 'large', // 2x2
    },
    {
      id: 2,
      title: 'Developmental Editing',
      description: 'Shape your manuscript with structural and narrative guidance.',
      icon: BookOpen,
      size: 'medium', // 1x2
    },
    {
      id: 3,
      title: 'Line & Copy Editing',
      description: 'Polish every sentence for clarity and eloquence.',
      icon: Sparkles,
      size: 'small', // 1x1
    },
    {
      id: 4,
      title: 'Proofreading',
      description: 'Final precision to ensure flawless, publication-ready copy.',
      icon: CheckCircle,
      size: 'small', // 1x1
    },
    {
      id: 5,
      title: 'Publishing Strategy',
      description: 'Navigate traditional, hybrid, and indie paths with confidence.',
      icon: Zap,
      size: 'medium', // 1x2
    },
    {
      id: 6,
      title: 'Formatting & Design',
      description: 'Professional interior and cover design that sells.',
      icon: Layers,
      size: 'small', // 1x1
    },
    {
      id: 7,
      title: 'Alpha & Beta Reading',
      description: 'Early feedback from trained readers you trust.',
      icon: Eye,
      size: 'small', // 1x1
    },
    {
      id: 8,
      title: 'Book Blurbs & Synopses',
      description: 'Compelling copy that captivates agents and readers.',
      icon: MessageSquare,
      size: 'medium', // 1x2
    },
    {
      id: 9,
      title: 'Content & Promotion',
      description: 'Strategic content to amplify your visibility and reach.',
      icon: Lightbulb,
      size: 'small', // 1x1
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="services" className="services section">
      <div className="services-topography">
        <div className="services-mark top-accent">✦</div>
        <div className="services-mark corner-accent">✧</div>
      </div>

      <div className="container services-container">
        <motion.div
          className="services-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.span className="section-label" variants={cardVariants}>
            Complete Literary Services
          </motion.span>

          <motion.h2 className="section-title" variants={cardVariants}>
            Every Service Your Story Needs
          </motion.h2>

          <motion.p className="services-intro" variants={cardVariants}>
            From first draft to bestseller. We guide every page of your journey.
          </motion.p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                className={`service-card service-${service.size}`}
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="service-inner">
                  <div className="service-frame">
                    <span className="frame-corner top-left">⌐</span>
                    <span className="frame-corner top-right">⌐</span>
                    <span className="frame-corner bottom-left">⌐</span>
                    <span className="frame-corner bottom-right">⌐</span>
                  </div>

                  <div className="service-icon">
                    <Icon size={service.size === 'large' ? 48 : 36} />
                  </div>

                  <h3 className="service-title">{service.title}</h3>

                  {service.size !== 'small' && (
                    <p className="service-description">{service.description}</p>
                  )}

                  <div className="service-link">
                    Explore →
                  </div>
                </div>

                <div className="service-bookmark">
                  <div className="bookmark-ribbon"></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p>Ready to transform your manuscript into a published masterpiece?</p>
          <button className="btn btn-primary">Start Your Journey</button>
        </motion.div>
      </div>
    </section>
  );
}

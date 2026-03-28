import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './FeaturedExperience.css';

export default function FeaturedExperience() {
  const bookExcerpts = [
    {
      id: 1,
      title: 'A Thousand Words',
      author: 'Sarah Mitchell',
      excerpt: 'The weight of silence held more truth than any spoken confession ever could.',
      tagline: 'A haunting meditation on memory',
      color: 'excerpt-coral',
    },
    {
      id: 2,
      title: 'Echoes of Tomorrow',
      author: 'David Chen',
      excerpt: 'In the margins of forgotten pages, we find the stories no one dared to tell.',
      tagline: 'Where history and mystery collide',
      color: 'excerpt-sage',
    },
    {
      id: 3,
      title: 'The Last Chapter',
      author: 'Emma Rodriguez',
      excerpt: 'Every ending is merely a prologue to something greater than ourselves.',
      tagline: 'A journey through time and transformation',
      color: 'excerpt-burgundy',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const bookVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
    hover: {
      y: -12,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section className="featured-experience section">
      <div className="featured-backdrop">
        <div className="featured-accent top-accent">✦</div>
        <div className="featured-accent bottom-accent">✧</div>
      </div>

      <div className="container featured-container">
        <motion.div
          className="featured-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.span className="section-label" variants={headerVariants}>
            Literary Spotlight
          </motion.span>

          <motion.h2 className="section-title" variants={headerVariants}>
            Stories We've Brought to Light
          </motion.h2>

          <motion.p className="featured-intro" variants={headerVariants}>
            Each author's journey is unique. Here, we celebrate the unforgettable narratives 
            we've helped shape and share with readers worldwide.
          </motion.p>
        </motion.div>

        {/* Featured Books Grid */}
        <motion.div
          className="featured-books"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {bookExcerpts.map((book, index) => (
            <motion.div
              key={book.id}
              className={`featured-book-card ${book.color}`}
              variants={bookVariants}
              whileHover="hover"
              custom={index}
            >
              {/* Book Spine */}
              <div className="book-spine"></div>

              {/* Page Decoration */}
              <div className="page-line"></div>

              {/* Content */}
              <div className="book-inner">
                <div className="book-number">{String(index + 1).padStart(2, '0')}</div>

                <div className="excerpt-content">
                  <h3 className="book-title">{book.title}</h3>

                  <p className="book-tagline">{book.tagline}</p>

                  <div className="excerpt-divider"></div>

                  <blockquote className="book-excerpt">
                    "{book.excerpt}"
                  </blockquote>

                  <div className="excerpt-footer">
                    <p className="book-author">By {book.author}</p>
                    <div className="footer-accent">✦</div>
                  </div>
                </div>

                {/* Bookmark Ribbon */}
                <div className="book-ribbon"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Gallery Section */}
        <motion.div
          className="featured-gallery"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="gallery-content">
            <h3>Every Book Has A Story</h3>
            <p>
              From first manuscript to final page design, every book that leaves Maventhoria 
              carries the mark of our expertise, passion, and commitment to literary excellence.
            </p>
            <div className="stats-mini">
              <div className="stat">
                <div className="stat-value">500+</div>
                <div className="stat-text">Books Published</div>
              </div>
              <div className="stat">
                <div className="stat-value">10M+</div>
                <div className="stat-text">Readers Worldwide</div>
              </div>
              <div className="stat">
                <div className="stat-value">98%</div>
                <div className="stat-text">Author Satisfaction</div>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-gallery">
            Begin Your Journey <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

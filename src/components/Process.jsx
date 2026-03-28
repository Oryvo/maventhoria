import { motion } from 'framer-motion';
import {
  Lightbulb,
  PenTool,
  FileText,
  CheckSquare,
  BookMarked,
  Rocket,
} from 'lucide-react';
import './Process.css';

export default function Process() {
  const chapters = [
    {
      id: 1,
      chapter: 'I',
      title: 'The Beginning',
      subtitle: 'Idea & Vision',
      description: 'We begin by understanding your vision, genre, and goals. Every great story starts with conversation.',
      icon: Lightbulb,
      details: 'Author consultation, market research, manuscript scope',
    },
    {
      id: 2,
      chapter: 'II',
      title: 'The Crafting',
      subtitle: 'Writing & Development',
      description: 'Through ghostwriting or developmental guidance, we shape your manuscript into a compelling narrative.',
      icon: PenTool,
      details: 'Structural guidance, narrative development, character arcs',
    },
    {
      id: 3,
      chapter: 'III',
      title: 'The Refinement',
      subtitle: 'Editing & Revision',
      description: 'Our expert editors refine structure, prose, and polish every page to publication standards.',
      icon: FileText,
      details: 'Developmental, line, copy editing and proofreading',
    },
    {
      id: 4,
      chapter: 'IV',
      title: 'The Polish',
      subtitle: 'Final Preparation',
      description: 'Final reads, blurb creation, and strategic feedback ensure your book is market-ready.',
      icon: CheckSquare,
      details: 'Blurbs, synopses, back matter, cover concepts',
    },
    {
      id: 5,
      chapter: 'V',
      title: 'The Design',
      subtitle: 'Publishing & Formatting',
      description: 'We guide you through design, formatting, and platform selection for your release path.',
      icon: BookMarked,
      details: 'Interior design, cover design, platform setup',
    },
    {
      id: 6,
      chapter: 'VI',
      title: 'The Launch',
      subtitle: 'Release & Promotion',
      description: 'Your book enters the world with promotional strategy and ongoing author support.',
      icon: Rocket,
      details: 'Launch strategy, promotion, ongoing support',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const chapterVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="process" className="process section">
      <div className="process-topography">
        <div className="process-mark left-mark">✦</div>
        <div className="process-mark right-mark">✧</div>
      </div>

      <div className="container process-container">
        <motion.div
          className="process-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.span className="section-label" variants={chapterVariants}>
            Your Literary Journey
          </motion.span>

          <motion.h2 className="section-title" variants={chapterVariants}>
            Six Beautiful Chapters
          </motion.h2>

          <motion.p className="process-intro" variants={chapterVariants}>
            Each stage of your story unfolds with purpose and care, bringing your manuscript 
            closer to the world, and your readers closer to your words.
          </motion.p>
        </motion.div>

        <div className="process-timeline">
          {chapters.map((chapter, index) => {
            const Icon = chapter.icon;
            return (
              <motion.div
                key={chapter.id}
                className="process-chapter"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={chapterVariants}
                style={{ transitionDelay: `${index * 0.05}s` }}
              >
                {/* Chapter Page Card */}
                <div className="chapter-page">
                  {/* Page Number - Top Left */}
                  <div className="page-number">
                    <span className="page-roman">{chapter.chapter}</span>
                  </div>

                  {/* Spine Fold Effect */}
                  <div className="page-spine"></div>

                  {/* Corner Marks */}
                  <div className="page-corner top-left">✦</div>
                  <div className="page-corner top-right">✦</div>
                  <div className="page-corner bottom-left">✧</div>
                  <div className="page-corner bottom-right">✧</div>

                  {/* Main Content */}
                  <div className="chapter-content">
                    <div className="chapter-icon-wrapper">
                      <div className="chapter-icon">
                        <Icon size={42} />
                      </div>
                    </div>

                    <div className="chapter-text">
                      <h3 className="chapter-number-text">{chapter.chapter}</h3>
                      <h2 className="chapter-title">{chapter.title}</h2>
                      <p className="chapter-subtitle">{chapter.subtitle}</p>

                      <div className="chapter-divider"></div>

                      <p className="chapter-description">{chapter.description}</p>

                      <p className="chapter-details">{chapter.details}</p>
                    </div>
                  </div>

                  {/* Page Footer Line */}
                  <div className="page-footer">
                    <div className="footer-line"></div>
                    <span className="footer-mark">✧</span>
                  </div>
                </div>

                {/* Connection Line to Next */}
                {index < chapters.length - 1 && (
                  <motion.div
                    className="chapter-arrow"
                    initial={{ opacity: 0, scaleY: 0 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    <div className="arrow-line">↓</div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

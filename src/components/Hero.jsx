import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

const Hero = ({ onOpenAssistant }) => {
  return (
    <section id="top" className="hero surface-dark">
      <div className="container hero__grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero__eyebrow">{profile.role}</p>

          <h1 className="hero__title">{profile.tagline}</h1>

          <p className="hero__subtitle">{profile.summary}</p>

          <div className="hero__cta-row">
            <a
              href="#projects"
              id="hero-view-projects"
              className="btn btn-primary"
            >
              Explore Case Studies
              <ArrowDownRight size={17} />
            </a>

            <button
              type="button"
              id="hero-ask-ai"
              className="btn btn-secondary-dark"
              onClick={onOpenAssistant}
            >
              <Sparkles size={16} />
              Ask AI About Kenny
            </button>

            <a
              href={profile.cvUrl}
              id="hero-download-cv"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost-dark"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          <div className="hero__social-row">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <Github size={16} />
              github.com/ph-kenny-chan
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <Linkedin size={16} />
              linkedin.com/in/kennychanph
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hero__social-link"
            >
              <Mail size={16} />
              {profile.email}
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="dossier"
          aria-label="Engineering career snapshot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="dossier__header">
            <span>Engineer Dossier</span>
            <span className="dossier__status">HK · Full-Stack &amp; AI</span>
          </div>

          <div className="dossier__list">
            {profile.highlights.map((item) => (
              <div className="dossier__item" key={item.label}>
                <span className="dossier__label">{item.label}</span>
                <span className="dossier__value">{item.value}</span>
                <span className="dossier__detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default Hero;

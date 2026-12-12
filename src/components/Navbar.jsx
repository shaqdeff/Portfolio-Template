import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';

const Navbar = ({ onOpenAssistant, onMobileMenuChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    onMobileMenuChange?.(mobileOpen);
  }, [mobileOpen, onMobileMenuChange]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#top"
            id="nav-brand"
            className="navbar__brand"
            onClick={() => setMobileOpen(false)}
          >
            <span className="navbar__monogram" aria-hidden="true">
              {profile.shortName}
            </span>
            <span>{profile.name}</span>
            <span className="navbar__loc">{profile.location}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    id={`nav-link-${link.id}`}
                    className={`navbar__link ${
                      activeSection === link.id ? 'navbar__link--active' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              id="nav-ask-ai-btn"
              className="navbar__ai-btn"
              onClick={onOpenAssistant}
              aria-label="Open Ask About Kenny AI assistant"
            >
              <Sparkles size={15} />
              <span>Ask AI</span>
            </button>

            <button
              type="button"
              id="nav-mobile-toggle"
              className="navbar__menu-btn"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <ul className="mobile-menu__list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="mobile-menu__link"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={20} />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-menu__footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAssistant();
                }}
              >
                <Sparkles size={16} />
                Ask AI About Kenny
              </button>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary-dark"
                onClick={() => setMobileOpen(false)}
              >
                Download CV (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

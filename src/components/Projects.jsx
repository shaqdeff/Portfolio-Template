import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

const CATEGORIES = [
  'All',
  'FinTech & Payments',
  'Healthcare & Enterprise',
  'Web & CMS',
];

const TpaArchitectureDiagram = () => (
  <div className="tpa-diagram" aria-label="Healthcare TPA architecture diagram">
    <div className="tpa-diagram__top">
      <span>QHMS · Enterprise Architecture</span>
      <span className="tpa-diagram__badge">Internal Portal</span>
    </div>

    <svg
      className="tpa-diagram__svg"
      viewBox="0 0 540 245"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Data flow from MSSQL, PostgreSQL, and Oracle through Informatica ETL and Azure TPA Backoffice into Unified Crystal and Jasper Reporting"
    >
      {/* Connectors */}
      <path
        d="M152 62 H198 M152 122 H198 M152 182 H198"
        stroke="rgba(242,238,230,0.28)"
        strokeWidth="1.5"
      />
      <path
        d="M198 62 V182 M198 122 H224"
        stroke="#34b384"
        strokeWidth="1.5"
      />
      <path d="M348 122 H378" stroke="#34b384" strokeWidth="1.5" />

      {/* Left: Multi-RDBMS Sources */}
      <rect
        x="18"
        y="38"
        width="134"
        height="46"
        rx="8"
        fill="#1e2126"
        stroke="rgba(242,238,230,0.18)"
      />
      <text x="32" y="59" fill="#f2eee6" fontSize="11" fontFamily="JetBrains Mono">
        MSSQL Server
      </text>
      <text x="32" y="74" fill="#8b8982" fontSize="9.5" fontFamily="Plus Jakarta Sans">
        Core Claims Store
      </text>

      <rect
        x="18"
        y="99"
        width="134"
        height="46"
        rx="8"
        fill="#1e2126"
        stroke="rgba(242,238,230,0.18)"
      />
      <text x="32" y="120" fill="#f2eee6" fontSize="11" fontFamily="JetBrains Mono">
        PostgreSQL
      </text>
      <text x="32" y="135" fill="#8b8982" fontSize="9.5" fontFamily="Plus Jakarta Sans">
        Portal Services
      </text>

      <rect
        x="18"
        y="160"
        width="134"
        height="46"
        rx="8"
        fill="#1e2126"
        stroke="rgba(242,238,230,0.18)"
      />
      <text x="32" y="181" fill="#f2eee6" fontSize="11" fontFamily="JetBrains Mono">
        Oracle DB
      </text>
      <text x="32" y="196" fill="#8b8982" fontSize="9.5" fontFamily="Plus Jakarta Sans">
        Enterprise Records
      </text>

      {/* Center: Informatica ETL + Azure TPA Core */}
      <rect
        x="224"
        y="52"
        width="124"
        height="140"
        rx="10"
        fill="#192320"
        stroke="rgba(52,179,132,0.55)"
      />
      <text x="238" y="76" fill="#34b384" fontSize="9.5" fontFamily="JetBrains Mono">
        MS AZURE CLOUD
      </text>
      <text x="238" y="102" fill="#f2eee6" fontSize="12" fontWeight="600" fontFamily="Space Grotesk">
        TPA Backoffice
      </text>
      <text x="238" y="120" fill="#f2eee6" fontSize="12" fontWeight="600" fontFamily="Space Grotesk">
        &amp; Informatica
      </text>
      <text x="238" y="142" fill="#a6a39c" fontSize="9.5" fontFamily="Plus Jakarta Sans">
        Cathay Pacific
      </text>
      <text x="238" y="156" fill="#a6a39c" fontSize="9.5" fontFamily="Plus Jakarta Sans">
        Admin Workflows
      </text>
      <text x="238" y="176" fill="#34b384" fontSize="9" fontFamily="JetBrains Mono">
        ETL SYNC READY
      </text>

      {/* Right: Unified Reporting Portal */}
      <rect
        x="378"
        y="52"
        width="144"
        height="140"
        rx="10"
        fill="#1e2126"
        stroke="rgba(242,238,230,0.2)"
      />
      <text x="392" y="76" fill="#a6a39c" fontSize="9.5" fontFamily="JetBrains Mono">
        UNIFIED PORTAL
      </text>
      <text x="392" y="102" fill="#f2eee6" fontSize="12" fontWeight="600" fontFamily="Space Grotesk">
        Integrated BI
      </text>
      <text x="392" y="120" fill="#f2eee6" fontSize="12" fontWeight="600" fontFamily="Space Grotesk">
        Reporting Hub
      </text>
      <rect
        x="392"
        y="136"
        width="116"
        height="20"
        rx="4"
        fill="#141619"
        stroke="rgba(242,238,230,0.12)"
      />
      <text x="401" y="149" fill="#d8d4cb" fontSize="9" fontFamily="JetBrains Mono">
        Crystal Reports
      </text>
      <rect
        x="392"
        y="162"
        width="116"
        height="20"
        rx="4"
        fill="#141619"
        stroke="rgba(242,238,230,0.12)"
      />
      <text x="401" y="175" fill="#d8d4cb" fontSize="9" fontFamily="JetBrains Mono">
        Jasper Reports
      </text>
    </svg>
  </div>
);

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="section surface-light">
      <div className="container">
        <div className="projects__top">
          <div>
            <span className="eyebrow">03 / Selected Case Studies</span>
            <h2 className="section-heading">
              Production systems delivered across FinTech &amp; Enterprise.
            </h2>
          </div>

          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                id={`project-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className={`filter-btn ${
                  selectedCategory === category ? 'filter-btn--active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <div className="project-card__media">
                {project.isArchitectureDiagram ? (
                  <TpaArchitectureDiagram />
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.shortTitle} interface preview`}
                    loading="lazy"
                  />
                )}
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span>{project.category}</span>
                  <span className="project-card__period">{project.period}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__role">
                  {project.role} · {project.company}
                </p>
                <p className="project-card__summary">{project.summary}</p>

                <div className="tag-list">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    id={`open-case-study-${project.id}`}
                    className="project-card__btn"
                    onClick={() => setActiveProject(project)}
                  >
                    Read Case Study
                    <ArrowUpRight size={16} />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__ext"
                    >
                      Live Site
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="project-card__ext">Private Enterprise</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <motion.div
                className="modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-study-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
              >
                <motion.div
                  className="modal-card"
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="modal-card__header">
                    <div>
                      <span
                        className="eyebrow"
                        style={{ marginBottom: '0.35rem' }}
                      >
                        {activeProject.category} · {activeProject.period}
                      </span>
                      <h3
                        id="case-study-modal-title"
                        className="project-card__title"
                      >
                        {activeProject.title}
                      </h3>
                      <p
                        className="project-card__role"
                        style={{ marginTop: '0.25rem' }}
                      >
                        {activeProject.role} — {activeProject.company}
                      </p>
                    </div>

                    <button
                      type="button"
                      id="close-case-study-modal"
                      className="modal-card__close"
                      aria-label="Close case study"
                      onClick={() => setActiveProject(null)}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="modal-card__content">
                    <div className="modal-card__image">
                      {activeProject.isArchitectureDiagram ? (
                        <TpaArchitectureDiagram />
                      ) : (
                        <img
                          src={activeProject.image}
                          alt={`${activeProject.shortTitle} screenshot`}
                        />
                      )}
                    </div>

                    <div className="modal-card__two-col">
                      <div>
                        <h4 className="modal-section-label">
                          Context &amp; Challenge
                        </h4>
                        <p className="project-card__summary">
                          {activeProject.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="modal-section-label">
                          Architecture &amp; Delivery
                        </h4>
                        <p className="project-card__summary">
                          {activeProject.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="modal-section-label">Verified Outcomes</h4>
                      <ul className="modal-card__impact">
                        {activeProject.impact.map((point) => (
                          <li key={point}>
                            <CheckCircle2 size={16} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="modal-section-label">Technologies Used</h4>
                      <div className="tag-list">
                        {activeProject.stack.map((tech) => (
                          <span className="tag" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {activeProject.liveUrl && (
                      <div>
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary"
                        >
                          Visit Live Application
                          <ExternalLink size={15} />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Projects;

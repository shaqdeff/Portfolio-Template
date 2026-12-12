import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { aiWorkflowStages, metaCaseStudy } from '../data/portfolioData';

const AiEngineering = ({ onOpenAssistant }) => {
  const [activeId, setActiveId] = useState(aiWorkflowStages[0].id);
  const currentStage =
    aiWorkflowStages.find((stage) => stage.id === activeId) ||
    aiWorkflowStages[0];

  return (
    <section id="ai-engineering" className="section surface-dark">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">02 / AI-Driven Engineering</span>
          <h2 className="section-heading">
            How I use AI to architect and ship real software.
          </h2>
          <p className="section-intro">
            AI does not replace engineering rigor—it compounds it. I pair
            14+ years of production system design with structured specs,
            agentic coding workflows, and automated verification to deliver
            maintainable applications faster.
          </p>
        </div>

        <div className="ai-workflow">
          <div
            className="ai-tabs"
            role="tablist"
            aria-label="AI-assisted software delivery stages"
          >
            {aiWorkflowStages.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  id={`ai-tab-${stage.id}`}
                  aria-selected={isActive}
                  aria-controls={`ai-panel-${stage.id}`}
                  className={`ai-tab ${isActive ? 'ai-tab--active' : ''}`}
                  onClick={() => setActiveId(stage.id)}
                >
                  <span className="ai-tab__step">STEP {stage.step}</span>
                  <span className="ai-tab__label">{stage.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              id={`ai-panel-${currentStage.id}`}
              role="tabpanel"
              aria-labelledby={`ai-tab-${currentStage.id}`}
              className="ai-stage-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <div>
                <h3 className="ai-stage__headline">{currentStage.headline}</h3>
                <p className="ai-stage__summary">{currentStage.summary}</p>

                <div className="ai-stage__split">
                  <div>
                    <h4 className="ai-stage__col-title ai-stage__col-title--human">
                      <ShieldCheck size={15} />
                      Human Engineering Judgment
                    </h4>
                    <ul className="ai-stage__list">
                      {currentStage.humanOwnership.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="ai-stage__col-title ai-stage__col-title--ai">
                      <Cpu size={15} />
                      AI Execution Leverage
                    </h4>
                    <ul className="ai-stage__list">
                      {currentStage.aiLeverage.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="artifact-box">
                <div className="artifact-box__bar">
                  <span
                    className="artifact-box__filename"
                    title={currentStage.artifactTitle}
                  >
                    <Terminal size={14} style={{ flexShrink: 0 }} />
                    <span>{currentStage.artifactTitle}</span>
                  </span>
                  <span className="artifact-box__tag">Artifact</span>
                </div>
                <pre className="artifact-box__code">
                  <code>{currentStage.artifactCode}</code>
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          className="meta-proof"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="meta-proof__top">
            <div>
              <span className="eyebrow">{metaCaseStudy.eyebrow}</span>
              <h3 className="meta-proof__title">{metaCaseStudy.title}</h3>
              <p className="meta-proof__desc">{metaCaseStudy.description}</p>
            </div>
            <button
              type="button"
              id="meta-open-assistant"
              className="btn btn-primary"
              onClick={onOpenAssistant}
            >
              <Sparkles size={16} />
              Try the Client-Side AI Assistant
            </button>
          </div>

          <div className="meta-proof__grid">
            {metaCaseStudy.metrics.map((metric) => (
              <div className="meta-proof__item" key={metric.label}>
                <span className="meta-proof__label">{metric.label}</span>
                <span className="meta-proof__before">{metric.before}</span>
                <span className="meta-proof__after">{metric.after}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiEngineering;

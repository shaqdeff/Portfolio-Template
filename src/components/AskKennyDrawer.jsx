import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react';
import {
  answerQuestion,
  initialSuggestedPrompts,
} from '../utils/assistantEngine';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi! I’m a client-side assistant grounded directly in Kenny Chan’s CV, case studies, and AI engineering workflow. Ask anything—zero external API calls required.',
  bullets: [
    'Explore how Kenny uses AI across specs, coding, and verification',
    'Ask about Quality HealthCare, Pocket Trader PSPs, or HKT Flexi',
    'Jump straight to any verified section of the portfolio',
  ],
  sources: [
    { label: 'AI Engineering', sectionId: 'ai-engineering' },
    { label: 'Experience', sectionId: 'experience' },
  ],
};

const AskKennyDrawer = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [suggested, setSuggested] = useState(initialSuggestedPrompts);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => inputRef.current?.focus(), 200);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const submitQuery = (rawText) => {
    const query = rawText.trim();
    if (!query) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
    };

    const reply = answerQuestion(query);
    const assistantMsg = {
      id: `assistant-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      bullets: reply.bullets,
      sources: reply.sources,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    if (reply.followUps?.length) {
      setSuggested(reply.followUps);
    }
    setInput('');
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitQuery(input);
  };

  const handleJumpToSection = (sectionId) => {
    onClose();
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 140);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.aside
            id="ask-kenny-drawer"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Ask About Kenny Assistant"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer__header">
              <div>
                <h2 className="drawer__title">
                  <Sparkles size={17} style={{ color: 'var(--accent-dark)' }} />
                  Ask About Kenny
                </h2>
                <p className="drawer__subtitle">
                  Local CV-Grounded Engine · 100% Static · No API Key
                </p>
              </div>
              <button
                type="button"
                id="close-assistant-drawer"
                className="drawer__close"
                aria-label="Close assistant"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer__messages" aria-live="polite">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chat-msg ${
                    msg.role === 'user'
                      ? 'chat-msg--user'
                      : 'chat-msg--assistant'
                  }`}
                >
                  <div className="chat-bubble">
                    <p>{msg.text}</p>
                    {msg.bullets && msg.bullets.length > 0 && (
                      <ul className="chat-bubble__bullets">
                        {msg.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="chat-sources">
                      {msg.sources.map((src) => (
                        <button
                          key={`${msg.id}-${src.sectionId}`}
                          type="button"
                          className="chat-source-btn"
                          onClick={() => handleJumpToSection(src.sectionId)}
                        >
                          {src.label}
                          <ArrowUpRight size={12} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="drawer__prompts" aria-label="Suggested questions">
              {suggested.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="prompt-chip"
                  onClick={() => submitQuery(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form className="drawer__form" onSubmit={handleFormSubmit}>
              <input
                ref={inputRef}
                id="assistant-query-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about AI workflow, Java, PSPs, QHMS..."
                className="drawer__input"
                aria-label="Ask a question about Kenny Chan"
              />
              <button
                type="submit"
                id="assistant-send-btn"
                className="drawer__send"
                aria-label="Send question"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default AskKennyDrawer;

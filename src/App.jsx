import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import {
  About,
  AiEngineering,
  AskKennyDrawer,
  Contact,
  Experience,
  Hero,
  Navbar,
  Projects,
  Tech,
} from './components';

const App = () => {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFloatingFab, setShowFloatingFab] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingFab(window.scrollY > 440);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const fabVisible = showFloatingFab && !assistantOpen && !mobileMenuOpen;

  return (
    <div>
      <Navbar
        onOpenAssistant={() => setAssistantOpen(true)}
        onMobileMenuChange={setMobileMenuOpen}
      />

      <main>
        <Hero onOpenAssistant={() => setAssistantOpen(true)} />
        <About />
        <AiEngineering onOpenAssistant={() => setAssistantOpen(true)} />
        <Projects />
        <Tech />
        <Experience />
        <Contact />
      </main>

      <AnimatePresence>
        {fabVisible && (
          <motion.button
            type="button"
            id="floating-ask-ai-btn"
            className="assistant-fab"
            onClick={() => setAssistantOpen(true)}
            aria-label="Ask AI about Kenny"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
          >
            <Sparkles size={17} className="assistant-fab__icon" />
            <span>Ask AI about Kenny</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AskKennyDrawer
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
};

export default App;

import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    setLoading(true);
    setStatus({ type: 'idle', message: '' });

    emailjs
      .send(
        profile.emailJs.serviceId,
        profile.emailJs.templateId,
        {
          from_name: form.name.trim(),
          to_name: profile.name,
          from_email: form.email.trim(),
          to_email: profile.email,
          message: form.message.trim(),
        },
        profile.emailJs.publicKey
      )
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: 'success',
            message:
              'Message sent successfully. Thank you — I will get back to you soon.',
          });
          setForm({ name: '', email: '', message: '' });
        },
        (error) => {
          console.error(error);
          setLoading(false);
          setStatus({
            type: 'error',
            message:
              'Could not send via EmailJS right now. You can email me directly at kennychan1225@gmail.com.',
          });
        }
      );
  };

  const directLinks = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/kennychanph',
      href: profile.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/ph-kenny-chan',
      href: profile.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Portfolio Domain',
      value: 'kennyphchan.me',
      href: profile.website,
      icon: Globe,
      external: true,
    },
    {
      label: 'Resume',
      value: 'Download CV_Kenny_Chan.pdf',
      href: profile.cvUrl,
      icon: Download,
      external: true,
    },
  ];

  return (
    <>
      <section id="contact" className="section surface-dark">
        <div className="container contact__grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">06 / Contact</span>
            <h2 className="section-heading">Let’s build something resilient.</h2>
            <p className="section-intro" style={{ marginTop: '1rem' }}>
              Interested in discussing senior full-stack engineering roles,
              AI-accelerated application delivery, or enterprise system
              modernization? Reach out directly or send a note here.
            </p>

            <div className="contact__links">
              {directLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="contact__link-row"
                  >
                    <span className="contact__link-left">
                      <Icon size={18} />
                      <span>
                        <span className="contact__link-label">{item.label}</span>
                        <span className="contact__link-value">{item.value}</span>
                      </span>
                    </span>
                    <ArrowUpRight size={17} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            id="contact-form"
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Wong"
                className="form-input"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className="form-input"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your team, role, or software project..."
                className="form-textarea"
                required
              />
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`form-status ${
                  status.type === 'success'
                    ? 'form-status--success'
                    : 'form-status--error'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <AlertCircle size={17} />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div>
              <button
                type="submit"
                id="contact-submit-btn"
                className="btn btn-primary"
                disabled={loading}
              >
                <Send size={16} />
                {loading ? 'Sending Message...' : 'Send Message'}
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <span>
            © {new Date().getFullYear()} {profile.name} · Engineered with React,
            Vite &amp; AI-Assisted Workflows
          </span>
          <a href="#top" className="footer__top-btn">
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </>
  );
};

export default Contact;

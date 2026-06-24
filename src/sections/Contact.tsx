import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSentMailto, setLastSentMailto] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMessage('Please completely fill in all fields of the contact form.');
      setFormState('error');
      return;
    }

    if (!validateEmail(formData.email)) {
      setErrorMessage('Please provide a valid, structured email address.');
      setFormState('error');
      return;
    }

    // Set submitting
    setFormState('submitting');

    // Simulate reliable API post
    setTimeout(() => {
      // Save to localStorage as simulated sent messages
      const existing = JSON.parse(localStorage.getItem('saved-messages') || '[]');
      existing.push({
        ...formData,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      });
      localStorage.setItem('saved-messages', JSON.stringify(existing));

      // Construct mailto link
      const emailRecipient = 'ibnrosheed9@gmail.com';
      const emailSubject = encodeURIComponent(formData.subject);
      const emailBody = encodeURIComponent(
        `Hello Yusuf Olanrewaju,\n\nYou have received a new message from your portfolio website:\n\n` +
        `Sender Name: ${formData.name}\n` +
        `Sender Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}\n\n` +
        `Best regards.`
      );
      
      const mailtoUrl = `mailto:${emailRecipient}?subject=${emailSubject}&body=${emailBody}`;
      setLastSentMailto(mailtoUrl);

      // Trigger standard redirection
      window.location.href = mailtoUrl;

      // Set success state
      setFormState('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            Let's Talk
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            Connect & Project Inquiry
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct info cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-sans">
                Contact Information
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                I am actively seeking contract roles, freelance development, and exciting full-stack engineering collaborations. Reach out directly or complete the form!
              </p>
            </div>

            {/* Information Cards Stack */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-850 dark:bg-slate-900/40">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Direct</h4>
                  <a href={personalInfo.socials.email} className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors break-all">
                    ibnrosheed9@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-850 dark:bg-slate-900/40">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:bg-emerald-400/10 dark:text-emerald-400">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">WhatsApp Chat</h4>
                  <a href={(personalInfo.socials as any).whatsapp} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                    {(personalInfo.socials as any).whatsappLabel}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-850 dark:bg-slate-900/40">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-slate-950 dark:text-slate-200">
                  <Github size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">GitHub Profile</h4>
                  <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                    yusufopeyemi
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-850 dark:bg-slate-900/40">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                  <Linkedin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">LinkedIn Profile</h4>
                  <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                    Opeyemi, Yusuf Olanrewaju
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-850 dark:bg-slate-900/40">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-green-500/10 text-green-500 dark:bg-green-400/10 dark:text-green-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Primary Location</h4>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {personalInfo.socials.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Form Card (Spans 7 cols on large) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/40">
              
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.5, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', damping: 15 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-500 mb-6"
                    >
                      <CheckCircle2 size={32} />
                    </motion.div>
                    
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-sans">
                      Inquiry Ready to Send!
                    </h3>
                    
                    <p className="mt-3 text-sm text-slate-500 max-w-sm dark:text-slate-400 leading-relaxed font-sans">
                      Your message has been formulated and directed to <strong className="text-blue-500 dark:text-blue-400">ibnrosheed9@gmail.com</strong>. We also triggered your system's default mail client to dispatch this message.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-xs justify-center">
                      {lastSentMailto && (
                        <a
                          href={lastSentMailto}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all cursor-pointer"
                        >
                          <Mail size={12} /> Send via Mail Client
                        </a>
                      )}
                      <button
                        onClick={() => setFormState('idle')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer"
                      >
                        <RefreshCw size={12} /> Write New Message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 font-sans">
                      <div>
                        <label htmlFor="name" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-sans font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 dark:border-slate-850 dark:bg-slate-950/60 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600"
                          placeholder="Opeyemi, Yusuf Olanrewaju"
                          disabled={formState === 'submitting'}
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-sans font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 dark:border-slate-850 dark:bg-slate-950/60 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600"
                          placeholder="example@mail.com"
                          disabled={formState === 'submitting'}
                        />
                      </div>
                    </div>

                    <div className="font-sans">
                      <label htmlFor="subject" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Subject
                      </label>
                      <input
                        id="subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-sans font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 dark:border-slate-850 dark:bg-slate-950/60 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600"
                        placeholder="Project Inquiry / Contract Proposal"
                        disabled={formState === 'submitting'}
                      />
                    </div>

                    <div className="font-sans">
                      <label htmlFor="message" className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Message Content
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-sans font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 dark:border-slate-850 dark:bg-slate-950/60 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 resize-none"
                        placeholder="Describe your project goals or specific engineering roles..."
                        disabled={formState === 'submitting'}
                      />
                    </div>

                    {/* Alert Panel */}
                    {formState === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 flex items-start gap-2.5 text-xs text-red-500"
                      >
                        <AlertCircle size={14} className="flex-none mt-0.5" />
                        <span>{errorMessage}</span>
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="inline-flex w-full items-center justify-center space-x-2 rounded-xl bg-blue-600 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:bg-blue-600/60"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>SUBMITTING INQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>SEND SECURE MESSAGE</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { BackToTop } from './components/BackToTop';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Services } from './sections/Services';
import { Roadmap } from './sections/Roadmap';
import { Certifications } from './sections/Certifications';
import { GitHubSection } from './sections/GitHubSection';
import { Blog } from './sections/Blog';
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        {/* Loader, Custom Cursor, and Back To Top triggers */}
        <Loader />
        <CustomCursor />
        <BackToTop />

        {/* Global Page Layout Container */}
        <div className="min-h-screen bg-[#0F172A] text-slate-100 transition-colors duration-500 dark:bg-[#0F172A] dark:text-slate-100 light:bg-slate-50 light:text-slate-900">
          <Navbar />
          
          <main className="relative z-10 flex flex-col">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Services />
            <Roadmap />
            <Certifications />
            <GitHubSection />
            <Blog />
            <Testimonials />
            <Contact />
          </main>

          <Footer />
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

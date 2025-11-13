
import React, { useState, useEffect } from 'react';
import { Theme } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import LuminaAIDetail from './components/LuminaAIDetail';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuroraBackground from './components/AuroraBackground';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = localStorage.getItem('theme') as Theme;
      return storedTheme && Object.values(Theme).includes(storedTheme) ? storedTheme : Theme.DARK;
    }
    return Theme.DARK;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(Theme.LIGHT, Theme.DARK, Theme.AURORA);
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  return (
    <div className={`bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen font-sans transition-colors duration-300`}>
      {theme === Theme.AURORA && <AuroraBackground />}
      <div className="relative z-10">
        <Header currentTheme={theme} onThemeChange={toggleTheme} />
        <main className="container mx-auto px-6 md:px-8">
          <Hero />
          <Projects />
          <LuminaAIDetail />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;


import React, { useState, useEffect } from 'react';
import { Theme } from '../types';
import { SunIcon, MoonIcon, SparklesIcon } from './icons/ThemeIcons';

interface HeaderProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const Header: React.FC<HeaderProps> = ({ currentTheme, onThemeChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projekte', href: '#projects' },
    { name: 'Lumina AI', href: '#lumina-ai-details' },
    { name: 'Über mich', href: '#about' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-8 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            Ehhm.s / Marcel
          </a>
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                {link.name}
              </a>
            ))}
          </nav>
          <div className="flex items-center space-x-4">
            <div className="flex items-center p-1 rounded-full bg-gray-200 dark:bg-gray-800">
              <button
                onClick={() => onThemeChange(Theme.LIGHT)}
                className={`p-1.5 rounded-full transition-colors ${currentTheme === Theme.LIGHT ? 'bg-white shadow' : 'hover:bg-gray-300 dark:hover:bg-gray-700'}`}
                aria-label="Light theme"
              >
                <SunIcon className="w-4 h-4 text-gray-800" />
              </button>
              <button
                onClick={() => onThemeChange(Theme.DARK)}
                className={`p-1.5 rounded-full transition-colors ${currentTheme === Theme.DARK ? 'bg-gray-900 shadow' : 'hover:bg-gray-300 dark:hover:bg-gray-700'}`}
                aria-label="Dark theme"
              >
                <MoonIcon className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => onThemeChange(Theme.AURORA)}
                className={`p-1.5 rounded-full transition-colors ${currentTheme === Theme.AURORA ? 'bg-purple-500 shadow' : 'hover:bg-gray-300 dark:hover:bg-gray-700'}`}
                aria-label="Aurora theme"
              >
                <SparklesIcon className="w-4 h-4 text-white" />
              </button>
            </div>
            <div className="hidden md:flex items-center space-x-1 text-sm font-medium">
              <span className="cursor-pointer text-gray-900 dark:text-white font-semibold">DE</span>
              <span className="text-gray-400">/</span>
              <span className="cursor-pointer text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">EN</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

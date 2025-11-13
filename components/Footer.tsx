
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-6 md:px-8 py-6 text-center text-gray-500 dark:text-gray-400">
        <p className="text-sm">&copy; {new Date().getFullYear()} Ehhm.s / Marcel</p>
        <p className="text-xs mt-1">Erstellt mit React & Tailwind</p>
      </div>
    </footer>
  );
};

export default Footer;

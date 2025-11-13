
import React from 'react';
import { ArrowDownIcon } from './icons/UtilityIcons';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="py-20 md:py-32 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
        Apps, AI-Tools & digitale Produkte
      </h1>
      <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
        Ich entwickle schlanke, fokussierte Anwendungen mit klarem Mehrwert – von AI-basierten Editoren bis hin zu smarten Produktivitäts-Tools. Diese Seite dient als zentraler Hub für meine Projekte und Produkte.
      </p>
      <a
        href="#projects"
        className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-950 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 transition-transform transform hover:scale-105"
      >
        Projekte ansehen
        <ArrowDownIcon className="ml-2 h-5 w-5" />
      </a>

      <div className="mt-20 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="bg-gray-100 dark:bg-gray-800/50 p-6 rounded-lg">
          <h3 className="font-bold mb-2 text-gray-900 dark:text-white">AI / Machine Learning</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Integration von KI in echten Produkten für kreative und produktive Anwendungsfälle.</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-800/50 p-6 rounded-lg">
          <h3 className="font-bold mb-2 text-gray-900 dark:text-white">Creator & Content Tools</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Entwicklung von Werkzeugen zur Optimierung von Social Media & Content Workflows.</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-800/50 p-6 rounded-lg">
          <h3 className="font-bold mb-2 text-gray-900 dark:text-white">Fokussierte UX</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Kleine, aber hochspezialisierte Apps mit klarer und intuitiver Benutzerführung.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { Project } from '../types';
import ProjectCard from './ProjectCard';
import { WhatsAppLogo } from './icons/ProjectLogos';

const PROJECTS: Project[] = [
  {
    id: 'lumina',
    category: 'AI Foto Editor',
    title: 'Lumina.AI',
    description: 'Lumina AI ist dein kreativer Co‑Pilot: Eine leistungsstarke Web-App, die mit Text-Prompts Fotos bearbeitet, KI-Bilder generiert und Bilder in Videos verwandelt – inklusive Community-Feed, Themes und 300 kostenlosen Credits zum Start.',
    imageUrl: '/images/project-lumina.jpg',
    productUrl: 'https://lumina-ai-373390161457.us-west1.run.app',
    infoUrl: '#lumina-ai-details',
  },
  {
    id: 'whatsapp-sorter',
    category: 'Produktivitäts-Tool',
    title: 'WhatsApp Screenshot Sorter Pro',
    description: 'Sortiert WhatsApp- & Messenger-Screenshots automatisch, 100% lokal auf Windows. Vorschau gratis – Anwenden mit Lizenz.',
    imageUrl: '/images/project-whatsapp-sorter.jpg',
    productUrl: '#',
    infoUrl: '#',
    logo: <WhatsAppLogo className="w-12 h-12" />,
  },
  {
    id: 'coming-soon',
    category: 'Weitere Projekte',
    title: 'Coming Soon',
    description: 'Platzhalter für zukünftige Apps, Tools und Experimente.',
    imageUrl: '/images/project-coming-soon.jpg',
    productUrl: '#',
    infoUrl: '#',
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          Projekte & Apps
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Dein eigener Mini-Appstore für alle Produkte
        </p>
      </div>
      <div className="space-y-16">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} reverseLayout={index % 2 !== 0} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
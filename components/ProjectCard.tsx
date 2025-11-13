import React from 'react';
import { Project } from '../types';
import { ExternalLinkIcon } from './icons/UtilityIcons';

interface ProjectCardProps {
  project: Project;
  reverseLayout?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, reverseLayout = false }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center`}>
      <div className={`relative rounded-lg overflow-hidden aspect-video group ${reverseLayout ? 'md:order-2' : ''}`}>
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className={reverseLayout ? 'md:order-1' : ''}>
        <p className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 mb-2">{project.category}</p>
        <div className="flex items-center gap-4 mb-2">
            {project.logo}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{project.description}</p>
        <div className="flex flex-wrap gap-4">
          <a
            href={project.productUrl}
            target={project.productUrl.startsWith('http') ? '_blank' : undefined}
            rel={project.productUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-950 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            Zum Produkt / Shop
          </a>
          {project.infoUrl !== '#' && (
            <a
              href={project.infoUrl}
              className="inline-flex items-center justify-center px-5 py-2.5 border border-gray-300 dark:border-gray-700 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Mehr Infos & Screenshots
              <ExternalLinkIcon className="ml-2 h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
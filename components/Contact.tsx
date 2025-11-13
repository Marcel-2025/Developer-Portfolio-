
import React from 'react';
import { GitHubIcon, InstagramIcon, LinktreeIcon } from './icons/SocialIcons';

const Contact: React.FC = () => {
  const socials = [
    { name: 'Linktree', icon: <LinktreeIcon />, url: 'https://linktr.ee/' },
    { name: 'GitHub', icon: <GitHubIcon />, url: 'https://github.com/' },
    { name: 'Instagram', icon: <InstagramIcon />, url: 'https://instagram.com/' },
  ];

  return (
    <section id="contact" className="py-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
        Kontakt & Kooperation
      </h2>
      <p className="max-w-xl mx-auto mt-4 text-lg text-gray-600 dark:text-gray-400">
        Interesse an einer Zusammenarbeit, einem Custom-Tool oder einer White-Label-Lösung? Melde dich gerne – ich beantworte Anfragen in der Regel zeitnah.
      </p>
      <div className="mt-8">
        <a 
          href="mailto:m.creation.execution@gmail.com"
          className="text-xl font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          m.creation.execution@gmail.com
        </a>
      </div>
      <div className="mt-8 flex justify-center space-x-6">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
            aria-label={social.name}
          >
            <span className="w-8 h-8">{social.icon}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;

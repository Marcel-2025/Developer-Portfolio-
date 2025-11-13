
import React from 'react';
import { CodeBracketIcon, CpuChipIcon, PaintBrushIcon } from './icons/UtilityIcons';

const About: React.FC = () => {
    return (
        <section id="about" className="py-20">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
                <div className="md:col-span-2">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
                        Über mich
                    </h2>
                    <img src="/images/profile-marcel.jpg" alt="Marcel Portrait" className="rounded-full w-40 h-40 object-cover mb-6 border-4 border-gray-200 dark:border-gray-700"/>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Indie-Entwickler mit Fokus auf AI-gestützte Creator-Tools und schlanke Produktivitäts-Apps. Ich baue digitale Produkte, die komplexe Probleme lösen und dabei einfach und intuitiv zu bedienen sind.
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                        Hier teile ich meine Projekte und Experimente. Ich bin immer offen für Kooperationen und spannende neue Ideen.
                    </p>
                </div>
                <div className="md:col-span-3 bg-gray-50 dark:bg-gray-800/50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        Tech-Stack & Fokus
                    </h3>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <CodeBracketIcon className="h-6 w-6 text-indigo-500 mr-4 mt-1 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Frontend</h4>
                                <p className="text-gray-600 dark:text-gray-400">React, Next.js, Tailwind CSS</p>
                            </div>
                        </li>
                        <li className="flex items-start">
                            <CpuChipIcon className="h-6 w-6 text-indigo-500 mr-4 mt-1 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Backend / Cloud</h4>
                                <p className="text-gray-600 dark:text-gray-400">Firebase, Google Cloud, Serverless</p>
                            </div>
                        </li>
                        <li className="flex items-start">
                            <PaintBrushIcon className="h-6 w-6 text-indigo-500 mr-4 mt-1 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Spezialgebiete</h4>
                                <p className="text-gray-600 dark:text-gray-400">AI-Workflows, Bildverarbeitung, Creator-Tools</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
import React from 'react';
import { CheckCircleIcon } from './icons/UtilityIcons';

const LuminaAIDetail: React.FC = () => {
    const features = [
        {
            title: 'Revolutionäre KI-Bildbearbeitung',
            points: [
                'Bearbeitung mit Text-Prompts: Einfach Bild hochladen, gewünschte Änderung beschreiben.',
                'Von realistisch bis fantastisch: z.B. Drachen in Landschaften, Sommer in Winter verwandeln.',
                'Multi-Format-Generierung: Automatische Ausgabe in 1:1, 16:9 und 9:16.',
                'Iterative Kreativität: Bereits generierte Bilder können als neue Basis verwendet werden.'
            ]
        },
        {
            title: 'Bilder zum Leben erwecken – mit KI-Video',
            points: [
                'Image-to-Video: Aus einem statischen Bild werden kurze, dynamische Clips.',
                'Animations-Prompts: Bewegung oder Szene beschreiben – Lumina AI erzeugt passende Animationen.',
                'Prompt-Vorschläge: Kuratierte Ideen je nach Bild, z.B. ‘Cinematic Actions’ oder ‘Scenery Transformations’.',
                'Ausgabe-Kontrolle: Auswahl von Seitenverhältnis und Auflösung (z.B. HD oder Full HD).'
            ]
        },
        {
            title: 'Kreative Community & Inspiration',
            points: [
                'Home Feed: Entdecke beeindruckende Werke der Community.',
                'Öffentliches Profil (optional): Teile deine Favoriten in einer eigenen Galerie.',
                'Interaktion: Liken, Kommentieren, Teilen und anderen Kreativen folgen.'
            ]
        },
        {
            title: 'Personalisierte & intuitive Experience',
            points: [
                'Anpassbare Themes: Light, Dark und ein lebendiger Cyberpunk-Modus.',
                'History & Favoriten: Alle Generierungen werden in deinem Verlauf gespeichert.',
                'Großzügiger Einstieg: 300 kostenlose Credits für neue Nutzer.'
            ]
        }
    ];

    return (
        <section id="lumina-ai-details" className="py-20 bg-gray-50 dark:bg-gray-900/50 my-20 rounded-lg">
            <div className="container mx-auto px-6 md:px-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Lumina AI – Dein kreativer Co‑Pilot
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Willkommen bei Lumina AI: einer intuitiven Web-App, die deine Ideen in beeindruckende Bilder und Videos verwandelt.
                    </p>
                    <a href="https://lumina-ai-373390161457.us-west1.run.app" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                        Lumina AI öffnen
                    </a>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
                    {features.map((feature, index) => (
                        <div key={index}>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                {`${index + 1}. ${feature.title}`}
                            </h3>
                            <ul className="space-y-3">
                                {feature.points.map((point, pIndex) => (
                                    <li key={pIndex} className="flex items-start">
                                        <CheckCircleIcon className="flex-shrink-0 h-5 w-5 text-indigo-500 mr-3 mt-0.5" />
                                        <span className="text-gray-600 dark:text-gray-400">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center bg-gray-100 dark:bg-gray-800/50 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold mb-4">So funktioniert es – in 3 Schritten</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <span className="text-3xl font-bold text-indigo-500">1.</span>
                            <h4 className="font-semibold mt-2">Upload</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Starte mit einem beliebigen Foto.</p>
                        </div>
                        <div>
                            <span className="text-3xl font-bold text-indigo-500">2.</span>
                            <h4 className="font-semibold mt-2">Describe</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Schreibe einen Text-Prompt.</p>
                        </div>
                        <div>
                            <span className="text-3xl font-bold text-indigo-500">3.</span>
                            <h4 className="font-semibold mt-2">Create</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Lass die KI deine Vision umsetzen.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LuminaAIDetail;
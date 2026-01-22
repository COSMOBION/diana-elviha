import React from 'react';
import { HeartHandshake, BookOpenCheck, Sprout, Scissors, Globe, GraduationCap } from 'lucide-react';

const InfoCards: React.FC = () => {
    const cards = [
        {
            icon: HeartHandshake,
            title: "Persoonlijke zorg",
            description: "Ik neem de tijd om te luisteren en samen naar oplossingen te zoeken."
        },
        {
            icon: BookOpenCheck,
            title: "Wetenschappelijk onderbouwd",
            description: "Zorg volgens actuele medische richtlijnen en bewezen inzichten."
        },
        {
            icon: Sprout,
            title: "Aanvullende benadering",
            description: "Homeopathie als ondersteuning, wanneer dit passend en verantwoord is."
        },
        {
            icon: Scissors,
            title: "Kleine ingrepen",
            description: "Behandeling van o.a. wratten en kleine procedures in de praktijk."
        },
        {
            icon: Globe, // Or Languages if preferred
            title: "Meertalig",
            description: "Consultaties in Nederlands, Engels, Russisch en Lets."
        },
        {
            icon: GraduationCap,
            title: "Blijvend bijgeschoold",
            description: "Regelmatige bijscholingen en congressen voor zorg van vandaag."
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {cards.map((card, index) => (
                <div key={index} className="bg-slate-50 p-6 md:p-8 rounded-2xl flex flex-col items-center text-center hover:bg-rose-50 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary text-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                        <card.icon size={28} className="text-rose-500" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2">{card.title}</h3>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        {card.description}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default InfoCards;

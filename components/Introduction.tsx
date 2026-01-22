import React from 'react';
import Button from './Button';
import InfoCards from './InfoCards';

interface IntroductionProps {
    onMoreClick?: () => void;
}

const Introduction: React.FC<IntroductionProps> = ({ onMoreClick }) => {
    // Ensuring the image path is correct relative to public
    const bioImage = "/freepik__model-img2-sitting-in-pose-and-out-fit-img1-smilin__2402.png";

    return (
        <section id="intro" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">

                {/* Bio Section - 2 Columns */}
                <div className="flex flex-col lg:flex-row items-stretch gap-12 mb-16">

                    {/* Left Column: Image */}
                    <div className="w-full lg:w-1/3 flex justify-center lg:justify-start">
                        <div className="relative w-full">
                            <img
                                src={bioImage}
                                alt="Dr. Diana Elviha"
                                className="rounded-2xl shadow-xl w-full object-cover h-[400px] md:h-[500px] lg:h-full"
                            // Fallback logic can be added if needed, similar to Hero
                            />
                            {/* Decorative element */}
                            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-rose-100 rounded-full -z-10 opacity-70"></div>
                        </div>
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="w-full lg:w-2/3 text-center lg:text-left flex flex-col">
                        <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 text-sm font-bold rounded-full mb-6 w-fit mx-auto lg:mx-0">
                            Uw huisarts
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
                            Dr. Diana Elviha
                        </h2>
                        <div className="text-base text-slate-600 leading-relaxed text-justify lg:text-left space-y-4 mb-8">
                            <p className="font-medium text-slate-700">
                                Als huisarts wil ik mijn patiënten kwalitatieve zorg aanbieden in een warme omgeving.
                            </p>
                            <p>
                                In mijn praktijk beoefen ik de klassieke geneeskunde, gebaseerd op wetenschappelijk bewezen richtlijnen.
                                Daarnaast heb ik een opleiding homeopathie gevolgd, die ik gebruik als aanvulling op de moderne geneeskunde.
                            </p>
                            <p>
                                In de praktijk worden ook kleine ingrepen onder lokale verdoving uitgevoerd, zoals het behandelen van wratten met vloeibare stikstof.
                                Ik blijf mij regelmatig bijscholen om mijn zorg actueel en zorgvuldig te houden.
                            </p>
                        </div>

                        <div className="flex justify-center lg:justify-start mt-auto">
                            {/* Use onClick if provided, fallback to standard behavior if needed (though logic here dictates we want the new page) */}
                            <Button
                                onClick={onMoreClick}
                                variant="primary"
                                // If onMoreClick is not provided, we could fallback to href, but for now we expect it to be handled by App.tsx
                                href={onMoreClick ? undefined : "#contact"}
                            >
                                Meer weten
                            </Button>
                        </div>
                    </div>

                </div>

                {/* 6 Cards Grid */}
                <InfoCards />

            </div>
        </section>
    );
};

export default Introduction;
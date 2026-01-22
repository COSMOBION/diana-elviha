import React from 'react';
import { ChevronLeft, GraduationCap, Briefcase, Globe, Award } from 'lucide-react';
import Button from './Button';
import { EXTERNAL_BOOKING_URL } from '../constants';

interface AboutProps {
    onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
    return (
        <section className="py-16 md:py-24 bg-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6">

                {/* Back Button */}
                <div className="mb-8">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-rose-500 font-medium hover:text-rose-600 transition-colors"
                    >
                        <ChevronLeft size={20} /> Terug naar Home
                    </button>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Header Section with Image */}
                    <div className="flex flex-col md:flex-row gap-10 items-start mb-12">
                        <div className="w-full md:w-1/3">
                            <img
                                src="/freepik__background__55589.png"
                                alt="Dr. Diana Elviha"
                                className="w-full rounded-2xl shadow-lg object-cover aspect-[3/4]"
                            />
                        </div>
                        <div className="w-full md:w-2/3">
                            <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 text-sm font-bold rounded-full mb-4">
                                Uw Huisarts
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Dr. Diana Elviha</h1>
                            <div className="prose prose-lg text-slate-600">
                                <p className="font-medium text-slate-800 mb-4">
                                    Beste patiënten, van harte welkom in mijn huisartsenpraktijk!
                                </p>
                                <p className="mb-4">
                                    Als huisarts wil ik u een kwalitatieve zorg aanbieden in een warme omgeving. In de praktijk beoefen ik de klassieke geneeskunde, gebaseerd op wetenschappelijk bewezen richtlijnen.
                                </p>
                                <p className="mb-4">
                                    Daarnaast heb ik de opleiding homeopathie gevolgd en graag gebruik ik de behandeling als een aanvulling van de moderne geneeskunde.
                                </p>
                                <p>
                                    Verder worden in de praktijk ook kleine ingrepen onder lokale verdoving uitgevoerd, het bevriezen van wratten met vloeibare stikstof en meer.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                        {/* Left Column: Studie & Loopbaan */}
                        <div className="space-y-10">
                            {/* Studie */}
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-500">
                                        <GraduationCap size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800">Studie</h3>
                                </div>
                                <div className="space-y-4 text-slate-600 text-sm md:text-base">
                                    <p>Ik ben geboren en afgestudeerd in Riga, hoofdstad van Letland.</p>
                                    <p>Als kind droomde ik al om dokter te worden, en werkte ik vanaf mijn zestiende in een ziekenhuis als zorgkundige.</p>
                                    <p>Ik heb mijn masterstudie geneeskunde aan de <strong>Latvijas Medicinas akademija</strong> (Academia Medicinae Latviensis jeb AML) afgerond als basisarts in 1994.</p>
                                    <p>Na nog 3 jaar specialisatieopleiding aan de <strong>Stradina Universiteit Riga</strong> (Universitas Rigensis Stradina) kreeg ik mijn master-na-masterdiploma huisartsgeneeskunde in 1997.</p>
                                    <p>Verder volg ik op regelmatige basis verschillende bijscholingen en congressen om op de hoogte te blijven van actuele en belangrijke informatie.</p>

                                    <div className="mt-6">
                                        <img
                                            src="/7bd3d75d-4514-4b0e-95fa-f54c43456c15.jpg"
                                            alt="Studie en opleiding"
                                            className="w-full rounded-xl shadow-sm object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Loopbaan */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500">
                                        <Briefcase size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800">Loopbaan</h3>
                                </div>

                                <div className="flex flex-col xl:flex-row gap-8">
                                    <div className="flex-1 relative border-l-2 border-slate-200 ml-5 space-y-8 pl-8 py-2">
                                        {/* Letland Group */}
                                        <div className="relative">
                                            <span className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-slate-300 border-2 border-white"></span>
                                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Letland</h4>

                                            <div className="space-y-4">
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">1986-1987</span>
                                                    <p className="text-slate-700 font-medium">Studentenjob als zorgkundige</p>
                                                    <p className="text-slate-500 text-sm">Children Clinical University Hospital of Riga</p>
                                                </div>
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">1988-1990</span>
                                                    <p className="text-slate-700 font-medium">Ambulancier-hulpverlener</p>
                                                </div>
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">1991-1994</span>
                                                    <p className="text-slate-700 font-medium">Verpleegkundige</p>
                                                    <p className="text-slate-500 text-sm">Pauls Stradinš Clinical University Hospital (academisch ziekenhuis in Riga)</p>
                                                </div>
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">1994-1997</span>
                                                    <p className="text-slate-700 font-medium">HAIO</p>
                                                    <p className="text-slate-500 text-sm">Verschillende ziekenhuizen en huisartsenpraktijk in Riga</p>
                                                </div>
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">1998-2006</span>
                                                    <p className="text-slate-700 font-medium">Huisarts in solopraktijk</p>
                                                    <p className="text-slate-500 text-sm">Riga</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Belgie Group */}
                                        <div className="relative">
                                            <span className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-slate-300 border-2 border-white"></span>
                                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">België</h4>

                                            <div className="space-y-4">
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">2008-2009</span>
                                                    <p className="text-slate-700 font-medium">Huisarts in duopraktijk</p>
                                                    <p className="text-slate-500 text-sm">Met Dr. D. Poels in 2340 Beerse</p>
                                                </div>
                                                <div>
                                                    <span className="block text-xs font-bold text-rose-500 mb-1">2010 - 2020</span>
                                                    <p className="text-slate-700 font-medium">Huisarts in solopraktijk</p>
                                                    <p className="text-slate-500 text-sm">BVBA Dr. D. Elviha in 2000 Antwerpen</p>
                                                </div>
                                                <div>
                                                    <span className="block text-xs font-bold text-green-600 mb-1">Sinds aug 2020</span>
                                                    <p className="text-slate-700 font-bold">Huisarts in solopraktijk</p>
                                                    <p className="text-slate-500 text-sm">BVBA Dr. D. Elviha, 3950 Bocholt (Lozen)</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Image Column */}
                                    <div className="w-full xl:w-1/3 flex-shrink-0">
                                        <img
                                            src="/unnamed (7).jpg"
                                            alt="Loopbaan afbeelding"
                                            className="w-full h-auto rounded-xl shadow-sm object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Taalvaardigheden & Extra */}
                        <div className="space-y-10">
                            <div className="bg-gradient-to-br from-rose-50 to-white p-6 rounded-2xl border border-rose-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-rose-500">
                                        <Globe size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800">Taalvaardigheden</h3>
                                </div>

                                <p className="text-slate-600 mb-6">Naast Nederlands spreek ik Engels, Russisch, Lets en een beetje Frans.</p>

                                <div className="space-y-4">
                                    {/* Nederlands */}
                                    <div>
                                        <div className="flex justify-between text-sm font-medium mb-1">
                                            <span className="text-slate-700">Nederlands</span>
                                            <span className="text-green-600">C1 (Uitstekend)</span>
                                        </div>
                                        <div className="w-full bg-white rounded-full h-2.5">
                                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '90%' }}></div>
                                        </div>
                                    </div>

                                    {/* Russisch */}
                                    <div>
                                        <div className="flex justify-between text-sm font-medium mb-1">
                                            <span className="text-slate-700">Russisch</span>
                                            <span className="text-green-600">C2 (Moedertaal/Vloeiend)</span>
                                        </div>
                                        <div className="w-full bg-white rounded-full h-2.5">
                                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '98%' }}></div>
                                        </div>
                                    </div>

                                    {/* Lets */}
                                    <div>
                                        <div className="flex justify-between text-sm font-medium mb-1">
                                            <span className="text-slate-700">Lets</span>
                                            <span className="text-green-600">C1 (Vloeiend)</span>
                                        </div>
                                        <div className="w-full bg-white rounded-full h-2.5">
                                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '90%' }}></div>
                                        </div>
                                    </div>

                                    {/* Engels */}
                                    <div>
                                        <div className="flex justify-between text-sm font-medium mb-1">
                                            <span className="text-slate-700">Engels</span>
                                            <span className="text-green-600">B2 (Goed)</span>
                                        </div>
                                        <div className="w-full bg-white rounded-full h-2.5">
                                            <div className="bg-green-400 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                                        </div>
                                        <p className="text-xs text-slate-400 mt-1 italic">I speak English.</p>
                                    </div>

                                    {/* Frans */}
                                    <div>
                                        <div className="flex justify-between text-sm font-medium mb-1">
                                            <span className="text-slate-700">Frans</span>
                                            <span className="text-green-600">A2 (Basis)</span>
                                        </div>
                                        <div className="w-full bg-white rounded-full h-2.5">
                                            <div className="bg-green-300 h-2.5 rounded-full" style={{ width: '30%' }}></div>
                                        </div>
                                        <p className="text-xs text-slate-400 mt-1 italic">Je parle un peu français.</p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-rose-100 flex items-center justify-center">
                                    <p className="text-center font-medium text-slate-700 italic">"Es runaju latviski"</p>
                                </div>
                            </div>

                            <div className="bg-slate-800 text-white p-8 rounded-2xl shadow-xl">
                                <div className="flex items-center gap-3 mb-4">
                                    <Award className="text-yellow-400" size={24} />
                                    <h3 className="text-xl font-bold">Kwaliteit & Zorg</h3>
                                </div>
                                <p className="text-slate-300 leading-relaxed mb-6">
                                    Mijn doel is om u te voorzien van de beste medische zorg, met aandacht voor uw persoonlijke situatie en welzijn. Ik combineer jarenlange ervaring met continue bijscholing.
                                </p>
                                <Button href={EXTERNAL_BOOKING_URL} external variant="primary" className="w-full justify-center">
                                    Maak een afspraak
                                </Button>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Back Button */}
                    <div className="mt-16 text-center">
                        <button
                            onClick={onBack}
                            className="px-8 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                        >
                            Terug naar Home
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;

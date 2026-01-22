import React, { useState } from 'react';
import { Stethoscope, Activity, ShieldCheck, FileText, ChevronDown, Check, MessageCircle, ClipboardList, TestTube2, Apple, Pill, UserPlus } from 'lucide-react';

const Services: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const items = [
    {
      id: 'diagnostiek',
      title: 'Diagnostiek',
      icon: Stethoscope,
      content: (
        <div className="space-y-8 text-slate-600">
          {/* Het gesprek */}
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-1/3">
              <img
                src="/photo_2025-12-25_18-34-38.jpg"
                alt="Het gesprek"
                className="w-full text-slate-400 bg-slate-100 rounded-lg shadow-sm object-cover aspect-[4/3]"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <MessageCircle className="text-rose-500" size={24} /> Het gesprek – altijd op de eerste plaats
              </h4>
              <p className="mb-2">
                Een goed gesprek vormt de basis van elke consultatie. Ik neem de tijd om niet alleen uw klachten en medische voorgeschiedenis te bespreken, maar ook hoe u zelf uw klachten ervaart, hoe ze volgens u zijn ontstaan en welke psychologische of psychosomatische factoren mogelijk meespelen.
              </p>
              <p className="italic font-medium text-rose-500">Uw verhaal is belangrijk.</p>
            </div>
          </div>

          {/* Voorbereiden */}
          <div className="bg-rose-50 p-6 rounded-xl">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
              <ClipboardList className="text-rose-500" size={24} /> Hoe kunt u zich voorbereiden?
            </h4>
            <p className="mb-4">Om het gesprek zo efficiënt en rustig mogelijk te laten verlopen, kunt u:</p>
            <ul className="space-y-2 list-none">
              {[
                "uw vragen vooraf opschrijven",
                "uw belangrijkste vragen eerst stellen",
                "bij meerdere vragen eventueel meerdere afspraken plannen",
                "een actuele medicatielijst meebrengen (via uw apotheek)",
                "tijdens de consultatie notities maken",
                "bij chronische klachten gedurende minstens 2 weken een dagboek bijhouden (bv. migraine, pijnscore, bloeddrukmetingen, medicatie en effect)"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check size={16} className="text-rose-500 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lichamelijk onderzoek */}
          <div>
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
              <Stethoscope className="text-rose-500" size={24} /> Lichamelijk onderzoek
            </h4>
            <p className="mb-2">Indien nodig volgt een lichamelijk onderzoek, zoals:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>meting van gewicht, spier- en vetpercentage</li>
              <li>bloeddrukmeting</li>
              <li>auscultatie en palpatie</li>
              <li>otoscopie, enz.</li>
            </ul>
          </div>

          {/* Aanvullend onderzoek */}
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-2/3">
              <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                <TestTube2 className="text-rose-500" size={24} /> Aanvullend onderzoek (indien aangewezen)
              </h4>
              <p className="mb-2">Wanneer nodig kan aanvullend onderzoek gebeuren, zoals:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {[
                  "urine- en bloedafname (verzonden naar het Centrum voor Medische Analyse)",
                  "PCR-testen en sneltesten",
                  "snelle DrugsScreen-testen",
                  "vroege zwangerschapstest",
                  "gynaecologisch onderzoek met uitstrijkjes",
                  "biopsie van een verdacht letsel",
                  "verwijzing voor medische beeldvorming",
                  "neurologisch onderzoek"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-1/3">
              <img
                src="/Gemini_Generated_Image_6oyurt6oyurt6oyu.png"
                alt="Aanvullend onderzoek"
                className="w-full text-slate-400 bg-slate-100 rounded-lg shadow-sm object-cover aspect-[4/3]"
              />
            </div>
          </div>

          {/* Uitgebreid onderzoek */}
          <div className="border-t border-rose-100 pt-6">
            <h4 className="font-bold text-lg text-slate-800 mb-4">Een uitgebreid onderzoek (in de praktijk)</h4>

            <div className="space-y-6">
              <div>
                <h5 className="font-bold text-slate-700 mb-1">1. Health Check (bloedonderzoek)</h5>
                <p className="mb-2 text-sm">Een uitgebreide bloedanalyse die een breed beeld geeft van uw gezondheid, waaronder:</p>
                <ul className="list-disc pl-5 text-sm space-y-1 mb-2">
                  <li>uw biologische leeftijd (FidAge®)</li>
                  <li>risico op diabetes</li>
                  <li>hart- en vaatgezondheid</li>
                  <li>nutritionele en hormonale balans</li>
                  <li>ontstekingsniveau</li>
                  <li>leverbelasting (oxidatieve stress) FidLab</li>
                </ul>
              </div>

              <div>
                <h5 className="font-bold text-slate-700 mb-1">2. Stress Check (stresshormoontest)</h5>
                <p className="text-sm">Een speekseltest om uw cortisol-profiel door de dag heen te meten. Dit meet de fysieke, emotionele en mentale stress-status van uw lichaam en kan helpen bij klachten zoals vermoeidheid, burnout of slaapproblemen. FidLab</p>
              </div>

              <div>
                <h5 className="font-bold text-slate-700 mb-1">3. Gut Check (darmmicrobioomtest)</h5>
                <p className="text-sm">Een analyse van uw darmmicrobioom, gezien het darmmicrobioom een spiegel is van uw algemene gezondheid. Deze test kan inzicht geven in spijsvertering, darmgezondheid en de impact hiervan op uw welzijn.</p>
              </div>
            </div>

            <p className="mt-6 font-medium text-slate-700 flex items-center gap-2">
              <UserPlus className="text-rose-500" size={24} /> Indien nodig verwijs ik u naar gespecialiseerde onderzoekcentra.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'behandeling',
      title: 'Behandeling en opvolging',
      icon: Activity,
      content: (
        <div className="space-y-8 text-slate-600">
          <p>Op basis van de diagnose stel ik samen met u een persoonlijk behandel- en opvolgplan op.</p>

          {/* Voeding */}
          <div>
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
              <Apple className="text-rose-500" size={24} /> Voeding, leefstijl en beweging
            </h4>
            <p className="mb-2">Ik geef advies en begeleiding bij:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>voedings- en dieetvragen bij medische aandoeningen</li>
              <li>gezond vermageren (Pronocal-proteïnedieet met medische opvolging)</li>
              <li>vasten en intermittent fasting</li>
              <li>beweging en fysieke activiteit, eventueel in samenwerking met een kinesist of arts fysische geneeskunde</li>
            </ul>
          </div>

          {/* Medische zorg */}
          <div>
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
              <Pill className="text-rose-500" size={24} /> Medische en aanvullende zorg
            </h4>
            <p className="mb-2">Waar nodig kan ik instaan voor:</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                "medicamenteuze behandeling",
                "aanvullende homeopathische en naturopathische therapie",
                "kleine ingrepen en lokale behandelingen",
                "cryotherapie (wratten, lentigo, ouderdomsvlekken, …)",
                "injecties en infiltraties (bv. cortisone, hyaluronzuur, Traumeel)",
                "intraveneuze infuusbehandelingen (bv. ijzerinfuus bij anemie)",
                "begeleiding bij rookstop",
                "ondersteuning bij het verminderen of stoppen van alcoholgebruik"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'preventie',
      title: 'Preventie en gezondheidspromotie',
      icon: ShieldCheck,
      content: (
        <div className="space-y-4 text-slate-600">
          <p>Preventie is een belangrijk onderdeel van mijn werk. Samen bekijken we welke preventieve maatregelen voor u zinvol zijn, zoals:</p>
          <ul className="space-y-2">
            {[
              "vaccinaties",
              "jaarlijks preventief gezondheidsoverzicht (GMD+) voor patiënten van 45 tot 75 jaar",
              "baarmoederhalskankerpreventie",
              "borstkankerpreventie",
              "dikkedarmkankerpreventie"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Check size={18} className="text-green-500 flex-shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 'gmd',
      title: 'Globaal Medisch Dossier (GMD)',
      icon: FileText,
      content: (
        <div className="space-y-4 text-slate-600">
          <p>Ik beheer uw Globaal Medisch Dossier (GMD), waarin al uw belangrijke medische informatie wordt verzameld.</p>
          <div className="bg-rose-50 p-6 rounded-xl border border-rose-100">
            <p className="font-medium text-slate-800">
              Het GMD is <span className="text-rose-600 underline decoration-wavy">gratis</span> en helpt mij om u beter te begeleiden en de samenwerking met andere zorgverleners vlot te laten verlopen.
            </p>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Medisch Aanbod</h2>
          <div className="w-20 h-1.5 bg-rose-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.id}
                className={`bg-slate-50 rounded-2xl overflow-hidden transition-all duration-300 border ${isOpen ? 'border-rose-300' : 'border-transparent hover:bg-rose-50'}`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className={`w-full flex items-center justify-between p-6 md:p-8 focus:outline-none transition-colors ${isOpen ? 'bg-rose-50/50' : 'bg-transparent'}`}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-6 text-left">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isOpen ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-rose-50 text-rose-500'}`}>
                      <item.icon size={24} />
                    </div>
                    <span className={`text-xl font-bold ${isOpen ? 'text-slate-900' : 'text-slate-700'}`}>{item.title}</span>
                  </div>
                  <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-rose-500' : 'text-slate-400'}`}>
                    <ChevronDown size={24} />
                  </span>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-6 md:p-8 pt-0 border-t border-transparent">
                    {item.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
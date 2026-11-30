import { CheckCircle2, MessageSquare, Scale } from 'lucide-react';
import { SlideShell } from '../SlideShell';

const KEY_TAKEAWAYS = [
  {
    num: '01',
    title: 'Modéliser plus de deux choix',
    desc: 'Une extension naturelle de la régression binaire pour expliquer simultanément K ≥ 3 catégories nominales.',
  },
  {
    num: '02',
    title: 'Des scores vers les probabilités',
    desc: 'La combinaison d’un score linéaire simple et de la fonction Softmax garantit des pourcentages totalisant 100 %.',
  },
  {
    num: '03',
    title: 'Rigueur et interprétabilité',
    desc: 'Sous réserve de respecter ses hypothèses (indépendance, taille d’échantillon, IIA), le modèle reste un outil de référence fiable.',
  },
];

export function Slide08Conclusion() {
  return (
    <SlideShell
      slideNumber={8}
      sectionTag="Synthèse"
      title="Conclusion"
      subtitle="Message clé de la présentation et remerciements"
    >
      <div className="flex h-full flex-col justify-between gap-6">
        {/* Top: 3 concise key synthesis takeaways */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {KEY_TAKEAWAYS.map((item) => (
            <div
              key={item.num}
              className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-teal-700">{item.num}</span>
                <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Center-Bottom: Main Conclusion + Merci pour votre attention */}
        <div className="flex-1 rounded-2xl bg-teal-50/50 border border-teal-200 p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-5">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-teal-200 text-teal-700 shadow-xs">
            <Scale className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700">
            La régression logistique multinomiale occupe une place centrale en analyse multivariée :
            elle permet de comprendre, quantifier et prédire les{' '}
            <strong className="font-semibold text-navy-900">décisions à choix multiples</strong>{' '}
            avec une formulation mathématique accessible et rigoureuse.
          </p>

          <div className="h-px w-24 bg-teal-300" />

          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900 [text-wrap:balance]">
              Merci pour votre attention
            </h3>
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-teal-800">
              <MessageSquare className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Place aux questions et à la discussion</span>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

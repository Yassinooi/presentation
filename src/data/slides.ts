import type { SlideSummary } from '../utils/presentationMath';

export interface SlideMetadata extends SlideSummary {
  navLabel: string;
  sectionTag: string;
}

export const SLIDES: SlideMetadata[] = [
  {
    id: 1,
    slug: 'introduction',
    navLabel: 'Introduction',
    sectionTag: 'Introduction',
    title: 'Analyse Multivariée',
    subtitle: 'Régression Logistique Multinomiale',
  },
  {
    id: 2,
    slug: 'definition',
    navLabel: 'Définition',
    sectionTag: 'Cadre conceptuel',
    title: 'Définition et Positionnement',
    subtitle: 'Du choix binaire à la classification multi-classes',
  },
  {
    id: 3,
    slug: 'principe',
    navLabel: 'Principe',
    sectionTag: 'Mécanisme',
    title: 'Principe et Fonctionnement',
    subtitle: 'Des variables explicatives à la catégorie prédite',
  },
  {
    id: 4,
    slug: 'modele-mathematique',
    navLabel: 'Modèle',
    sectionTag: 'Formalisation',
    title: 'Modèle Mathématique',
    subtitle: 'Formule de base en 2 étapes, exercice et exemple Python simple',
  },
  {
    id: 5,
    slug: 'cas-utilisation',
    navLabel: 'Applications',
    sectionTag: 'Domaines',
    title: "Cas d'Utilisation",
    subtitle: 'Modélisation des choix discrets dans cinq secteurs clés',
  },
  {
    id: 6,
    slug: 'conditions-hypotheses',
    navLabel: 'Hypothèses',
    sectionTag: 'Validité',
    title: 'Conditions et Hypothèses',
    subtitle: 'Prérequis statistiques et hypothèse IIA',
  },
  {
    id: 7,
    slug: 'interpretation',
    navLabel: 'Interprétation',
    sectionTag: 'Analyse des sorties',
    title: 'Interprétation des Résultats',
    subtitle: 'Coefficients β, Odds Ratios, p-valeurs et probabilités prédites',
  },
  {
    id: 8,
    slug: 'conclusion',
    navLabel: 'Bilan',
    sectionTag: 'Synthèse',
    title: 'Avantages, Limites et Conclusion',
    subtitle: 'Portée et vigilance méthodologique en analyse multivariée',
  },
];

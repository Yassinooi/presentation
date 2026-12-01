import PptxGenJS from 'pptxgenjs';
import {
  computeSimpleExercise,
  evaluateTransportChoice,
  predictStudentResult,
  STUDENT_MODEL_SUMMARY,
} from './presentationMath';

const COLORS = {
  white: 'FFFFFF',
  slate50: 'F8FAFC',
  slate100: 'F1F5F9',
  slate200: 'E2E8F0',
  slate400: '94A3B8',
  slate500: '64748B',
  slate600: '475569',
  slate700: '334155',
  navy900: '0B192C',
  navy800: '102542',
  teal50: 'F0FDFA',
  teal100: 'CCFBF1',
  teal200: '99F6E4',
  teal600: '0D9488',
  teal700: '0F766E',
  teal800: '115E59',
  amber50: 'FFFBEB',
  amber200: 'FDE68A',
  amber600: 'D97706',
  amber700: 'B45309',
} as const;

const FONT_SANS = 'Calibri';
const FONT_MONO = 'Consolas';

const SLIDE_W = 13.333;
const MARGIN_X = 0.55;
const CONTENT_W = SLIDE_W - MARGIN_X * 2;

const PYTHON_SNIPPET = `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

# 1. Données simples
X = [[2,1],[3,2],[4,1],[5,3],[6,4],[8,5],[10,5],[12,6],
     [14,7],[15,8],[16,8],[18,9],[20,9],[22,10],[25,10]]
y = ['Echec']*5 + ['Passable']*5 + ['Excellent']*5

# 2. Train / Test et Entraînement
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
model = LogisticRegression().fit(X_train, y_train)

# 3. Coefficients, Intercept et Score
print("Classes :", model.classes_)
print("Coefficients :\\n", model.coef_)
print("Intercept :", model.intercept_)
print("Score (Accuracy) :", model.score(X_test, y_test))

# 4. Prédiction
print("Prédiction [13, 7] :", model.predict([[13, 7]])[0])
print("Probabilités :", model.predict_proba([[13, 7]]))`;

function addSlideHeaderAndFooter(
  slide: PptxGenJS.Slide,
  slideNumber: number,
  sectionTag: string,
  title: string,
  subtitle: string
) {
  slide.background = { color: COLORS.white };

  // Top section tag + slide number
  slide.addText(
    [
      {
        text: `${String(slideNumber).padStart(2, '0')}  ·  `,
        options: { fontFace: FONT_MONO, fontSize: 10, bold: true, color: COLORS.teal700 },
      },
      {
        text: sectionTag.toUpperCase(),
        options: { fontFace: FONT_SANS, fontSize: 10, bold: true, color: COLORS.teal700 },
      },
    ],
    { x: MARGIN_X, y: 0.35, w: 7, h: 0.28 }
  );

  // Top-right presentation label
  slide.addText('Analyse Multivariée · Régression Logistique Multinomiale', {
    x: 6.8,
    y: 0.35,
    w: SLIDE_W - MARGIN_X - 6.8,
    h: 0.28,
    align: 'right',
    fontFace: FONT_SANS,
    fontSize: 9.5,
    color: COLORS.slate500,
  });

  // Main title & subtitle
  slide.addText(title, {
    x: MARGIN_X,
    y: 0.62,
    w: CONTENT_W,
    h: 0.45,
    fontFace: FONT_SANS,
    fontSize: 24,
    bold: true,
    color: COLORS.navy900,
  });

  slide.addText(subtitle, {
    x: MARGIN_X,
    y: 1.07,
    w: CONTENT_W,
    h: 0.28,
    fontFace: FONT_SANS,
    fontSize: 12.5,
    color: COLORS.slate600,
  });

  // Divider line
  slide.addShape('line', {
    x: MARGIN_X,
    y: 1.42,
    w: CONTENT_W,
    h: 0,
    line: { color: COLORS.slate200, width: 1 },
  });

  // Footer divider + page number
  slide.addShape('line', {
    x: MARGIN_X,
    y: 7.05,
    w: CONTENT_W,
    h: 0,
    line: { color: COLORS.slate200, width: 0.75 },
  });

  slide.addText('Fondements théoriques', {
    x: MARGIN_X,
    y: 7.12,
    w: 5,
    h: 0.24,
    fontFace: FONT_SANS,
    fontSize: 9,
    color: COLORS.slate400,
  });

  slide.addText(`${slideNumber} / 8`, {
    x: SLIDE_W - MARGIN_X - 1.5,
    y: 7.12,
    w: 1.5,
    h: 0.24,
    align: 'right',
    fontFace: FONT_MONO,
    fontSize: 9.5,
    bold: true,
    color: COLORS.slate500,
  });
}

function addCard(
  slide: PptxGenJS.Slide,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string = COLORS.white,
  border: string = COLORS.slate200
) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: border, width: 1 },
  });
}

export interface PptxBuildOptions {
  heroImageDataUrl?: string | null;
}

/**
 * Builds the 8-slide French university presentation in PptxGenJS.
 * Works identically in browser and Node environments.
 */
export function buildPresentationDeck(_options: PptxBuildOptions = {}): PptxGenJS {
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';
  pres.author = 'Yassin Aguedi, Abdelah Bensliman, Challok';
  pres.company = 'Présentation Universitaire';
  pres.subject = 'Régression Logistique Multinomiale';
  pres.title = 'Analyse Multivariée : Régression Logistique Multinomiale';

  // =========================================================================
  // SLIDE 1 — Title Slide (Centered)
  // =========================================================================
  {
    const s1 = pres.addSlide();
    s1.background = { color: COLORS.white };

    s1.addText('01  ·  Statistique multivariée', {
      x: MARGIN_X,
      y: 0.45,
      w: 5.0,
      h: 0.28,
      fontFace: FONT_MONO,
      fontSize: 10.5,
      bold: true,
      color: COLORS.teal700,
    });

    s1.addText('Fondements théoriques · Classification supervisée', {
      x: 6.5,
      y: 0.45,
      w: SLIDE_W - MARGIN_X - 6.5,
      h: 0.28,
      align: 'right',
      fontFace: FONT_SANS,
      fontSize: 10.5,
      color: COLORS.slate500,
    });

    // Centered Main Title
    s1.addText('Analyse Multivariée', {
      x: 0.8,
      y: 2.05,
      w: 11.733,
      h: 0.95,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 48,
      bold: true,
      color: COLORS.navy900,
    });

    s1.addText('Régression Logistique Multinomiale', {
      x: 0.8,
      y: 3.05,
      w: 11.733,
      h: 0.55,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 24,
      bold: true,
      color: COLORS.teal700,
    });

    s1.addShape('line', {
      x: 5.9,
      y: 3.78,
      w: 1.53,
      h: 0,
      line: { color: COLORS.teal600, width: 2 },
    });

    // Presented by members underneath
    s1.addText('PRESENTED BY:', {
      x: 1.5,
      y: 4.08,
      w: 10.333,
      h: 0.3,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 11,
      bold: true,
      color: COLORS.slate500,
    });

    s1.addText('Yassin Aguedi   ·   Abdelah Bensliman   ·   Challok', {
      x: 1.5,
      y: 4.44,
      w: 10.333,
      h: 0.4,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 15,
      bold: true,
      color: COLORS.navy900,
    });

    // Bottom preserved context strip
    s1.addShape('line', {
      x: MARGIN_X,
      y: 6.18,
      w: CONTENT_W,
      h: 0,
      line: { color: COLORS.slate200, width: 1 },
    });

    s1.addText(
      [
        {
          text: 'Modèles de ',
          options: { fontFace: FONT_SANS, fontSize: 10.5, color: COLORS.slate600 },
        },
        {
          text: 'classification supervisée',
          options: { fontFace: FONT_SANS, fontSize: 10.5, bold: true, color: COLORS.navy900 },
        },
        {
          text: ' reliant plusieurs variables explicatives à une variable qualitative pour estimer la ',
          options: { fontFace: FONT_SANS, fontSize: 10.5, color: COLORS.slate600 },
        },
        {
          text: "probabilité d'appartenance",
          options: { fontFace: FONT_SANS, fontSize: 10.5, bold: true, color: COLORS.navy900 },
        },
        {
          text: ' à plus de deux choix possibles.',
          options: { fontFace: FONT_SANS, fontSize: 10.5, color: COLORS.slate600 },
        },
      ],
      { x: MARGIN_X, y: 6.32, w: 7.4, h: 0.62, valign: 'top' }
    );

    s1.addText(
      'Entrées : X₁…Xₚ   ·   Mécanisme : Logit & Softmax   ·   Sorties : K ≥ 3 classes',
      {
        x: 7.9,
        y: 6.38,
        w: SLIDE_W - MARGIN_X - 7.9,
        h: 0.45,
        align: 'right',
        fontFace: FONT_MONO,
        fontSize: 9.5,
        bold: true,
        color: COLORS.teal700,
      }
    );

    s1.addText('1 / 8', {
      x: SLIDE_W - MARGIN_X - 1.5,
      y: 7.12,
      w: 1.5,
      h: 0.24,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 9.5,
      bold: true,
      color: COLORS.slate500,
    });
  }

  // =========================================================================
  // SLIDE 2 — Définition et Positionnement
  // =========================================================================
  {
    const s2 = pres.addSlide();
    addSlideHeaderAndFooter(
      s2,
      2,
      'Cadre conceptuel',
      'Définition et Positionnement',
      'Généralisation de la régression logistique à plus de deux catégories'
    );

    const leftCards = [
      {
        tag: '01 · NATURE DU MODÈLE',
        title: 'Prédire une variable nominale (K ≥ 3)',
        body: 'Méthode statistique supervisée modélisant une variable dépendante qualitative comportant trois modalités ou plus, sans ordre hiérarchique naturel.',
        fill: COLORS.white,
        border: COLORS.slate200,
      },
      {
        tag: '02 · VARIABLES EXPLICATIVES MULTIPLES',
        title: 'Approche multivariée conjointe',
        body: 'Combine simultanément des prédicteurs quantitatifs (âge, revenu, durée) et qualitatifs (statut, région) pour isoler l’effet propre de chaque facteur.',
        fill: COLORS.white,
        border: COLORS.slate200,
      },
      {
        tag: 'IDÉE CLÉ À RETENIR',
        title: 'K − 1 équations simultanées',
        body: 'Plutôt que d’estimer K modèles binaires isolés, le modèle multinomial garantit que la somme des probabilités vaut exactement 100 %.',
        fill: COLORS.teal50,
        border: COLORS.teal200,
      },
    ];

    leftCards.forEach((c, idx) => {
      const cy = 1.62 + idx * 1.76;
      addCard(s2, MARGIN_X, cy, 4.95, 1.62, c.fill, c.border);
      s2.addText(c.tag, {
        x: MARGIN_X + 0.2,
        y: cy + 0.14,
        w: 4.55,
        h: 0.22,
        fontFace: FONT_SANS,
        fontSize: 9.5,
        bold: true,
        color: COLORS.teal700,
      });
      s2.addText(c.title, {
        x: MARGIN_X + 0.2,
        y: cy + 0.38,
        w: 4.55,
        h: 0.3,
        fontFace: FONT_SANS,
        fontSize: 13.5,
        bold: true,
        color: COLORS.navy900,
      });
      s2.addText(c.body, {
        x: MARGIN_X + 0.2,
        y: cy + 0.72,
        w: 4.55,
        h: 0.8,
        fontFace: FONT_SANS,
        fontSize: 11,
        color: COLORS.slate600,
        valign: 'top',
      });
    });

    // Right comparison container
    addCard(s2, 5.75, 1.62, 7.03, 5.14, COLORS.white, COLORS.slate200);
    s2.addText('Comparaison : Logistique Binaire vs Multinomiale', {
      x: 5.95,
      y: 1.76,
      w: 5.0,
      h: 0.3,
      fontFace: FONT_SANS,
      fontSize: 13.5,
      bold: true,
      color: COLORS.navy900,
    });
    s2.addText('2 issues vs K ≥ 3 issues', {
      x: 10.6,
      y: 1.78,
      w: 1.98,
      h: 0.26,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 10,
      color: COLORS.slate500,
    });

    // Binary card
    addCard(s2, 5.95, 2.2, 3.22, 3.85, COLORS.slate50, COLORS.slate200);
    s2.addText('Logistique Binaire (K = 2)', {
      x: 6.12,
      y: 2.34,
      w: 2.88,
      h: 0.28,
      fontFace: FONT_SANS,
      fontSize: 12.5,
      bold: true,
      color: COLORS.navy900,
    });
    s2.addText('Variable cible dichotomique\n(Oui / Non, Succès / Échec)', {
      x: 6.12,
      y: 2.66,
      w: 2.88,
      h: 0.48,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      color: COLORS.slate600,
    });
    addCard(s2, 6.12, 3.28, 2.88, 1.72, COLORS.white, COLORS.slate200);
    s2.addText('P(Y = 1) : 70 %', {
      x: 6.26,
      y: 3.55,
      w: 2.6,
      h: 0.35,
      fontFace: FONT_MONO,
      fontSize: 11,
      bold: true,
      color: COLORS.navy900,
    });
    s2.addShape('roundRect', {
      x: 6.26,
      y: 3.92,
      w: 1.82,
      h: 0.22,
      rectRadius: 0.04,
      fill: { color: COLORS.navy900 },
    });
    s2.addText('1 − P(Y = 1) : 30 %', {
      x: 6.26,
      y: 4.25,
      w: 2.6,
      h: 0.3,
      fontFace: FONT_MONO,
      fontSize: 10.5,
      color: COLORS.slate600,
    });
    s2.addShape('roundRect', {
      x: 6.26,
      y: 4.58,
      w: 0.85,
      h: 0.22,
      rectRadius: 0.04,
      fill: { color: COLORS.slate400 },
    });
    s2.addText('Équations : 1 seule équation\nLien : Sigmoïde logistique', {
      x: 6.12,
      y: 5.18,
      w: 2.88,
      h: 0.72,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      color: COLORS.slate700,
    });

    // Multinomial card
    addCard(s2, 9.35, 2.2, 3.22, 3.85, COLORS.teal50, COLORS.teal200);
    s2.addText('Logistique Multinomiale (K ≥ 3)', {
      x: 9.52,
      y: 2.34,
      w: 2.88,
      h: 0.28,
      fontFace: FONT_SANS,
      fontSize: 12.5,
      bold: true,
      color: COLORS.navy900,
    });
    s2.addText('Variable nominale multi-classes\n(Bus / Taxi / Voiture)', {
      x: 9.52,
      y: 2.66,
      w: 2.88,
      h: 0.48,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      color: COLORS.slate600,
    });
    addCard(s2, 9.52, 3.28, 2.88, 1.72, COLORS.white, COLORS.teal200);
    const branches = [
      { label: 'P(Y = 1) : 52 %', w: 1.55, color: COLORS.teal600 },
      { label: 'P(Y = 2) : 31 %', w: 0.98, color: COLORS.navy900 },
      { label: 'P(Y = Réf) : 17 %', w: 0.58, color: COLORS.amber600 },
    ];
    branches.forEach((b, idx) => {
      const by = 3.42 + idx * 0.5;
      s2.addText(b.label, {
        x: 9.65,
        y: by,
        w: 2.6,
        h: 0.22,
        fontFace: FONT_MONO,
        fontSize: 10,
        bold: true,
        color: COLORS.navy900,
      });
      s2.addShape('roundRect', {
        x: 9.65,
        y: by + 0.23,
        w: b.w,
        h: 0.16,
        rectRadius: 0.04,
        fill: { color: b.color },
      });
    });
    s2.addText('Équations : K − 1 vs Référence\nContrainte : ∑ P(Y = j) = 100 %', {
      x: 9.52,
      y: 5.18,
      w: 2.88,
      h: 0.72,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: COLORS.teal800,
    });

    // Bottom note
    addCard(s2, 5.95, 6.18, 6.62, 0.44, COLORS.slate50, COLORS.slate200);
    s2.addText(
      'Remarque : lorsque K = 2, la régression multinomiale se réduit exactement à la régression logistique binaire.',
      {
        x: 6.1,
        y: 6.26,
        w: 6.32,
        h: 0.28,
        fontFace: FONT_SANS,
        fontSize: 10.5,
        color: COLORS.slate600,
      }
    );
  }

  // =========================================================================
  // SLIDE 3 — Principe et Fonctionnement
  // =========================================================================
  {
    const s3 = pres.addSlide();
    addSlideHeaderAndFooter(
      s3,
      3,
      'Mécanisme',
      'Principe et Fonctionnement',
      'Chaîne de décision probabiliste illustrée sur le choix de transport'
    );

    const pipeline = [
      {
        step: 'Étape 1',
        title: 'Variables explicatives',
        desc: 'Observation des caractéristiques individuelles X₁, X₂, …, Xₚ (distance, budget).',
      },
      {
        step: 'Étape 2',
        title: 'Calcul des scores',
        desc: 'Le modèle calcule un score linéaire ηⱼ pour chaque catégorie face à la référence.',
      },
      {
        step: 'Étape 3',
        title: 'Probabilités',
        desc: 'Normalisation entre 0 % et 100 % avec une somme totale égale à 100 %.',
      },
      {
        step: 'Étape 4',
        title: 'Catégorie prédite',
        desc: 'Sélection de la classe obtenant la probabilité maximale (arg max).',
      },
    ];

    pipeline.forEach((p, idx) => {
      const px = MARGIN_X + idx * 3.12;
      const isLast = idx === 3;
      addCard(
        s3,
        px,
        1.62,
        2.88,
        1.75,
        isLast ? COLORS.teal50 : COLORS.white,
        isLast ? COLORS.teal600 : COLORS.slate200
      );
      s3.addText(p.step, {
        x: px + 0.18,
        y: 1.75,
        w: 2.5,
        h: 0.24,
        fontFace: FONT_MONO,
        fontSize: 10.5,
        bold: true,
        color: isLast ? COLORS.teal800 : COLORS.teal700,
      });
      s3.addText(p.title, {
        x: px + 0.18,
        y: 2.04,
        w: 2.52,
        h: 0.3,
        fontFace: FONT_SANS,
        fontSize: 13,
        bold: true,
        color: COLORS.navy900,
      });
      s3.addText(p.desc, {
        x: px + 0.18,
        y: 2.4,
        w: 2.52,
        h: 0.85,
        fontFace: FONT_SANS,
        fontSize: 10.5,
        color: COLORS.slate600,
        valign: 'top',
      });
      if (idx < 3) {
        s3.addText('→', {
          x: px + 2.88,
          y: 2.28,
          w: 0.24,
          h: 0.35,
          align: 'center',
          fontFace: FONT_SANS,
          fontSize: 16,
          bold: true,
          color: COLORS.teal700,
        });
      }
    });

    // Illustrative Example Box
    const sim = evaluateTransportChoice({ distanceKm: 10, budgetIndex: 5 });
    addCard(s3, MARGIN_X, 3.62, CONTENT_W, 3.18, COLORS.white, COLORS.slate200);
    s3.addText('Exemple conceptuel : Variables → Modèle → Probabilités → Choix prédit', {
      x: MARGIN_X + 0.25,
      y: 3.78,
      w: 8.5,
      h: 0.32,
      fontFace: FONT_SANS,
      fontSize: 14,
      bold: true,
      color: COLORS.navy900,
    });
    s3.addText(`Mode prédit : ${sim.predicted.label}`, {
      x: 9.6,
      y: 3.8,
      w: 2.95,
      h: 0.28,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 11.5,
      bold: true,
      color: COLORS.teal700,
    });

    // Col 1: Inputs
    addCard(s3, MARGIN_X + 0.25, 4.25, 3.45, 2.32, COLORS.slate50, COLORS.slate200);
    s3.addText("1. VARIABLES D'ENTRÉE (X)", {
      x: MARGIN_X + 0.42,
      y: 4.42,
      w: 3.1,
      h: 0.25,
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: COLORS.slate500,
    });
    s3.addText('Distance du trajet (X₁) : 10 km\n\nIndice de budget (X₂) : 5 / 10', {
      x: MARGIN_X + 0.42,
      y: 4.88,
      w: 3.1,
      h: 1.2,
      fontFace: FONT_SANS,
      fontSize: 12.5,
      bold: true,
      color: COLORS.navy900,
    });

    // Col 2: Scores & Probs
    s3.addText('2. Scores ηⱼ & 3. Probabilités prédites', {
      x: 4.5,
      y: 4.25,
      w: 5.0,
      h: 0.25,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: COLORS.slate500,
    });

    sim.categories.forEach((cat, idx) => {
      const cy = 4.58 + idx * 0.68;
      const pct = Math.round(cat.probability * 100);
      const isWinner = cat.id === sim.predicted.id;
      addCard(
        s3,
        4.5,
        cy,
        4.95,
        0.58,
        isWinner ? COLORS.teal50 : COLORS.white,
        isWinner ? COLORS.teal600 : COLORS.slate200
      );
      s3.addText(cat.label, {
        x: 4.66,
        y: cy + 0.08,
        w: 1.7,
        h: 0.24,
        fontFace: FONT_SANS,
        fontSize: 11.5,
        bold: true,
        color: COLORS.navy900,
      });
      s3.addText(`score = ${cat.score.toFixed(2)}   |   ${pct} %`, {
        x: 6.4,
        y: cy + 0.08,
        w: 2.9,
        h: 0.24,
        align: 'right',
        fontFace: FONT_MONO,
        fontSize: 11,
        bold: isWinner,
        color: isWinner ? COLORS.teal800 : COLORS.navy900,
      });
      s3.addShape('roundRect', {
        x: 4.66,
        y: cy + 0.37,
        w: 4.62,
        h: 0.1,
        rectRadius: 0.04,
        fill: { color: COLORS.slate100 },
      });
      s3.addShape('roundRect', {
        x: 4.66,
        y: cy + 0.37,
        w: Math.max(0.25, (4.62 * pct) / 100),
        h: 0.1,
        rectRadius: 0.04,
        fill: { color: isWinner ? COLORS.teal600 : COLORS.navy800 },
      });
    });

    // Col 3: Final decision
    addCard(s3, 9.7, 4.25, 2.82, 2.32, COLORS.teal50, COLORS.teal600);
    s3.addText('4. DÉCISION FINALE', {
      x: 9.85,
      y: 4.45,
      w: 2.52,
      h: 0.25,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: COLORS.teal800,
    });
    s3.addText(sim.predicted.label, {
      x: 9.85,
      y: 4.95,
      w: 2.52,
      h: 0.45,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 22,
      bold: true,
      color: COLORS.navy900,
    });
    s3.addText(`${Math.round(sim.predicted.probability * 100)} % de probabilité\n(Probabilité maximale)`, {
      x: 9.85,
      y: 5.5,
      w: 2.52,
      h: 0.6,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 11,
      bold: true,
      color: COLORS.teal700,
    });
  }

  // =========================================================================
  // SLIDE 4 — Modèle Mathématique + Exercice + Python
  // =========================================================================
  {
    const s4 = pres.addSlide();
    addSlideHeaderAndFooter(
      s4,
      4,
      'Formalisation',
      'Modèle Mathématique',
      'Formule de base en 2 étapes, exercice théorique et exemple Python (scikit-learn)'
    );

    // Left Step 1 (Compact)
    addCard(s4, MARGIN_X, 1.62, 5.05, 1.74, COLORS.slate50, COLORS.slate200);
    s4.addText('1. Calculer un score simple (comme y = a + b·X)', {
      x: MARGIN_X + 0.18,
      y: 1.7,
      w: 4.69,
      h: 0.22,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: COLORS.teal700,
    });
    addCard(s4, MARGIN_X + 0.18, 1.96, 4.69, 0.42, COLORS.white, COLORS.slate200);
    s4.addText('ln(P(j) / P(Réf)) = β₀ + β₁ · X', {
      x: MARGIN_X + 0.25,
      y: 2.02,
      w: 4.55,
      h: 0.3,
      align: 'center',
      fontFace: FONT_MONO,
      fontSize: 12.5,
      bold: true,
      color: COLORS.navy900,
    });
    s4.addText(
      '• X : variable mesurée   • β : poids (positif = augmente le score)\n• Réf : choix de base dont le score vaut toujours 0',
      {
        x: MARGIN_X + 0.18,
        y: 2.46,
        w: 4.69,
        h: 0.8,
        fontFace: FONT_SANS,
        fontSize: 9.5,
        color: COLORS.slate600,
      }
    );

    // Left Step 2 (Compact)
    addCard(s4, MARGIN_X, 3.46, 5.05, 1.52, COLORS.white, COLORS.slate200);
    s4.addText('2. Passer des scores aux % (Softmax)', {
      x: MARGIN_X + 0.18,
      y: 3.54,
      w: 4.69,
      h: 0.22,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: COLORS.teal700,
    });
    addCard(s4, MARGIN_X + 0.18, 3.8, 4.69, 0.4, COLORS.slate50, COLORS.slate200);
    s4.addText('P(j) = e^Score(j) / Total des e^Score', {
      x: MARGIN_X + 0.25,
      y: 3.85,
      w: 4.55,
      h: 0.3,
      align: 'center',
      fontFace: FONT_MONO,
      fontSize: 12,
      bold: true,
      color: COLORS.navy900,
    });
    s4.addText(
      "L'exponentielle eˣ rend tous les scores positifs, puis la division par le total donne des pourcentages totalisant 100 %.",
      {
        x: MARGIN_X + 0.18,
        y: 4.28,
        w: 4.69,
        h: 0.62,
        fontFace: FONT_SANS,
        fontSize: 9.5,
        color: COLORS.slate600,
      }
    );

    // Left Bottom: Exercice théorique (Bus / Vélo / Voiture, X = 2)
    const exo = computeSimpleExercise(2);
    addCard(s4, MARGIN_X, 5.08, 5.05, 1.72, COLORS.white, COLORS.teal200);
    s4.addText('Exercice théorique (X = 2)', {
      x: MARGIN_X + 0.18,
      y: 5.16,
      w: 2.5,
      h: 0.22,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: COLORS.navy900,
    });
    s4.addText(`Prédiction : ${exo.winnerLabel}`, {
      x: MARGIN_X + 2.65,
      y: 5.16,
      w: 2.22,
      h: 0.22,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 9.5,
      bold: true,
      color: COLORS.teal700,
    });

    const exoRows: PptxGenJS.TableRow[] = [
      [
        { text: 'Choix', options: { bold: true, fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
        { text: 'Score', options: { bold: true, fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
        { text: 'e^Score', options: { bold: true, align: 'right', fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
        { text: 'P(j)', options: { bold: true, align: 'right', fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
      ],
      ...exo.rows.map((r): PptxGenJS.TableRow => {
        const bg = r.isWinner ? COLORS.teal50 : COLORS.white;
        return [
          { text: r.label, options: { bold: true, fill: { color: bg }, color: COLORS.navy900 } },
          { text: `${r.formulaText} = ${r.score.toFixed(1)}`, options: { fontFace: FONT_MONO, fill: { color: bg }, color: COLORS.slate700 } },
          { text: r.expScore.toFixed(2), options: { fontFace: FONT_MONO, align: 'right', fill: { color: bg }, color: COLORS.slate700 } },
          { text: `${(r.probability * 100).toFixed(1)} %`, options: { fontFace: FONT_MONO, bold: true, align: 'right', fill: { color: bg }, color: r.isWinner ? COLORS.teal700 : COLORS.navy900 } },
        ];
      }),
    ];

    s4.addTable(exoRows, {
      x: MARGIN_X + 0.18,
      y: 5.44,
      w: 4.69,
      colW: [1.15, 1.38, 1.0, 1.16],
      border: { type: 'solid', pt: 0.75, color: COLORS.slate200 },
      fontFace: FONT_SANS,
      fontSize: 8.5,
      rowH: 0.29,
      valign: 'middle',
    });

    // Right Top: Exemple d'application Python (scikit-learn)
    addCard(s4, 5.82, 1.62, 6.96, 2.98, COLORS.slate50, COLORS.slate200);
    s4.addText("Exemple d'application en Python (scikit-learn)", {
      x: 6.02,
      y: 1.71,
      w: 4.5,
      h: 0.24,
      fontFace: FONT_SANS,
      fontSize: 12,
      bold: true,
      color: COLORS.navy900,
    });
    s4.addText('Prédiction [13, 7] : Passable', {
      x: 10.0,
      y: 1.72,
      w: 2.58,
      h: 0.24,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 10,
      bold: true,
      color: COLORS.teal700,
    });
    s4.addText(PYTHON_SNIPPET, {
      x: 6.02,
      y: 1.98,
      w: 6.56,
      h: 2.54,
      fontFace: FONT_MONO,
      fontSize: 7.4,
      color: COLORS.navy900,
      valign: 'top',
    });

    // Right Bottom: Prédiction sur nouvel étudiant [13, 7]
    const studentPred = predictStudentResult(13, 7);
    addCard(s4, 5.82, 4.72, 6.96, 2.08, COLORS.white, COLORS.slate200);
    s4.addText("Résultats & Prédiction sur [13h d'étude, 7 devoirs]", {
      x: 6.02,
      y: 4.82,
      w: 4.2,
      h: 0.24,
      fontFace: FONT_SANS,
      fontSize: 11.5,
      bold: true,
      color: COLORS.navy900,
    });
    s4.addText(
      `Score : ${(STUDENT_MODEL_SUMMARY.accuracy * 100).toFixed(0)} %  ·  Prédiction : ${studentPred.predicted}`,
      {
        x: 9.7,
        y: 4.83,
        w: 2.88,
        h: 0.24,
        align: 'right',
        fontFace: FONT_MONO,
        fontSize: 10,
        bold: true,
        color: COLORS.teal700,
      }
    );

    const tableRows: PptxGenJS.TableRow[] = [
      [
        { text: 'Classe', options: { bold: true, fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
        { text: 'coef_ [h, dev]', options: { bold: true, fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
        { text: 'intercept_', options: { bold: true, fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
        { text: 'Probabilité [13, 7]', options: { bold: true, align: 'right', fill: { color: COLORS.slate50 }, color: COLORS.slate700 } },
      ],
      ...studentPred.rows.map((r): PptxGenJS.TableRow => {
        const bg = r.isWinner ? COLORS.teal50 : COLORS.white;
        const pct = `${(r.probability * 100).toFixed(1)} %`;
        return [
          { text: r.label, options: { bold: true, fill: { color: bg }, color: COLORS.navy900 } },
          { text: `[${r.coefHours.toFixed(3)}, ${r.coefHomeworks.toFixed(3)}]`, options: { fontFace: FONT_MONO, fill: { color: bg }, color: COLORS.slate700 } },
          { text: r.intercept.toFixed(3), options: { fontFace: FONT_MONO, fill: { color: bg }, color: COLORS.slate700 } },
          { text: pct, options: { fontFace: FONT_MONO, bold: true, align: 'right', fill: { color: bg }, color: r.isWinner ? COLORS.teal700 : COLORS.navy900 } },
        ];
      }),
    ];

    s4.addTable(tableRows, {
      x: 6.02,
      y: 5.14,
      w: 6.56,
      colW: [1.4, 2.06, 1.35, 1.75],
      border: { type: 'solid', pt: 0.75, color: COLORS.slate200 },
      fontFace: FONT_SANS,
      fontSize: 9.5,
      rowH: 0.36,
      valign: 'middle',
    });
  }

  // =========================================================================
  // SLIDE 5 — Cas d'Utilisation
  // =========================================================================
  {
    const s5 = pres.addSlide();
    addSlideHeaderAndFooter(
      s5,
      5,
      'Domaines',
      "Cas d'Utilisation",
      'Cinq champs disciplinaires où les décisions comportent plus de deux issues'
    );

    const cards = [
      {
        num: '01',
        domain: 'Marketing',
        desc: "Prédire le choix d'une marque, d'une offre ou d'un canal d'achat parmi plusieurs concurrents.",
        target: 'Marque A · Marque B · Marque C',
        vars: 'Prix, promo, âge, fidélité',
        isHighlight: false,
      },
      {
        num: '02',
        domain: 'Transport & Mobilité',
        desc: 'Modéliser le choix modal des usagers pour dimensionner les réseaux urbains.',
        target: 'Bus · Taxi · Voiture · Marche',
        vars: 'Temps de trajet, coût, distance',
        isHighlight: false,
      },
      {
        num: '03',
        domain: 'Éducation',
        desc: "Anticiper l'orientation académique ou la filière d'études choisie par les étudiants.",
        target: 'Sciences · Économie · Lettres · Droit',
        vars: 'Notes, profil scolaire, vœux',
        isHighlight: false,
      },
      {
        num: '04',
        domain: 'Finance & Banque',
        desc: 'Expliquer le type de produit financier ou de portefeuille souscrit par un client.',
        target: 'Livret · Assurance-vie · Actions',
        vars: 'Patrimoine, aversion au risque',
        isHighlight: false,
      },
      {
        num: '05',
        domain: 'Santé & Recherche clinique',
        desc: 'Classer des patients entre plusieurs diagnostics ou parcours de soins dans des études.',
        target: 'Sous-type 1 · Sous-type 2 · Témoin',
        vars: 'Biomarqueurs, antécédents, âge',
        isHighlight: false,
      },
      {
        num: 'SYNTHÈSE',
        domain: "Point commun transversal",
        desc: "Quantifier comment les facteurs explicatifs déplacent les probabilités d'une option discrète vers une autre.",
        target: 'Sortie cible : K ≥ 3 nominal',
        vars: 'Apport : Probabilités & OR',
        isHighlight: true,
      },
    ];

    cards.forEach((c, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const cx = MARGIN_X + col * 4.14;
      const cy = 1.62 + row * 2.62;

      addCard(
        s5,
        cx,
        cy,
        3.94,
        2.44,
        c.isHighlight ? COLORS.teal50 : COLORS.white,
        c.isHighlight ? COLORS.teal200 : COLORS.slate200
      );

      s5.addText(c.num, {
        x: cx + 0.2,
        y: cy + 0.16,
        w: 3.54,
        h: 0.22,
        fontFace: FONT_MONO,
        fontSize: 9.5,
        bold: true,
        color: c.isHighlight ? COLORS.teal700 : COLORS.slate400,
      });

      s5.addText(c.domain, {
        x: cx + 0.2,
        y: cy + 0.42,
        w: 3.54,
        h: 0.3,
        fontFace: FONT_SANS,
        fontSize: 13.5,
        bold: true,
        color: COLORS.navy900,
      });

      s5.addText(c.desc, {
        x: cx + 0.2,
        y: cy + 0.78,
        w: 3.54,
        h: 0.78,
        fontFace: FONT_SANS,
        fontSize: 10.5,
        color: COLORS.slate600,
        valign: 'top',
      });

      s5.addShape('line', {
        x: cx + 0.2,
        y: cy + 1.64,
        w: 3.54,
        h: 0,
        line: { color: c.isHighlight ? COLORS.teal200 : COLORS.slate100, width: 1 },
      });

      s5.addText(`${c.target}\n${c.vars}`, {
        x: cx + 0.2,
        y: cy + 1.72,
        w: 3.54,
        h: 0.62,
        fontFace: FONT_SANS,
        fontSize: 9.5,
        bold: true,
        color: c.isHighlight ? COLORS.teal800 : COLORS.navy900,
      });
    });
  }

  // =========================================================================
  // SLIDE 6 — Conditions et Hypothèses
  // =========================================================================
  {
    const s6 = pres.addSlide();
    addSlideHeaderAndFooter(
      s6,
      6,
      'Validité statistique',
      'Conditions et Hypothèses',
      'Six prérequis fondamentaux pour garantir la fiabilité des estimations'
    );

    const conditions = [
      {
        num: '01',
        title: 'Variable dépendante nominale (K ≥ 3)',
        why: 'Catégories sans ordre hiérarchique naturel (sinon modèle ordinal).',
      },
      {
        num: '02',
        title: 'Modalités mutuellement exclusives',
        why: 'Chaque observation appartient à une seule et unique catégorie.',
      },
      {
        num: '03',
        title: 'Indépendance des observations',
        why: 'Individus non corrélés afin de garantir des erreurs-types fiables.',
      },
      {
        num: '04',
        title: 'Absence de multicolinéarité sévère',
        why: 'Des prédicteurs trop corrélés rendent l’estimation des poids instable.',
      },
      {
        num: '05',
        title: 'Taille d’échantillon adéquate',
        why: 'Assez d’observations dans chaque modalité pour éviter la séparation.',
      },
      {
        num: '06',
        title: 'Hypothèse IIA',
        why: 'Le ratio P(A)/P(B) reste invariant à l’ajout d’une 3e alternative.',
      },
    ];

    conditions.forEach((cond, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = MARGIN_X + col * 3.55;
      const cy = 1.62 + row * 1.76;

      addCard(s6, cx, cy, 3.38, 1.6, COLORS.white, COLORS.slate200);
      s6.addText(cond.num, {
        x: cx + 0.18,
        y: cy + 0.14,
        w: 1.0,
        h: 0.22,
        fontFace: FONT_MONO,
        fontSize: 10.5,
        bold: true,
        color: COLORS.teal700,
      });
      s6.addText(cond.title, {
        x: cx + 0.18,
        y: cy + 0.4,
        w: 3.02,
        h: 0.44,
        fontFace: FONT_SANS,
        fontSize: 11.5,
        bold: true,
        color: COLORS.navy900,
      });
      s6.addText(cond.why, {
        x: cx + 0.18,
        y: cy + 0.88,
        w: 3.02,
        h: 0.62,
        fontFace: FONT_SANS,
        fontSize: 10,
        color: COLORS.slate600,
        valign: 'top',
      });
    });

    // Right: Focus IIA
    addCard(s6, 7.68, 1.62, 5.1, 3.85, COLORS.white, COLORS.slate200);
    s6.addText('FOCUS : HYPOTHÈSE IIA', {
      x: 7.88,
      y: 1.76,
      w: 4.7,
      h: 0.22,
      fontFace: FONT_SANS,
      fontSize: 9.5,
      bold: true,
      color: COLORS.teal700,
    });
    s6.addText('Independence of Irrelevant Alternatives', {
      x: 7.88,
      y: 2.02,
      w: 4.7,
      h: 0.3,
      fontFace: FONT_SANS,
      fontSize: 13.5,
      bold: true,
      color: COLORS.navy900,
    });
    s6.addText(
      'Le ratio des chances P(A) / P(B) ne dépend pas de la présence d’une autre modalité C.',
      {
        x: 7.88,
        y: 2.38,
        w: 4.7,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 10.5,
        color: COLORS.slate600,
      }
    );

    // Visual IIA box
    addCard(s6, 7.88, 2.95, 4.7, 1.85, COLORS.slate50, COLORS.slate200);
    s6.addText('Situation 1 (2 choix)  ·  Ratio V / B = 1 : 1', {
      x: 8.04,
      y: 3.06,
      w: 4.38,
      h: 0.24,
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: COLORS.navy900,
    });
    s6.addShape('roundRect', {
      x: 8.04,
      y: 3.36,
      w: 2.1,
      h: 0.36,
      rectRadius: 0.05,
      fill: { color: COLORS.navy900 },
    });
    s6.addText('Voiture 50 %', {
      x: 8.04,
      y: 3.38,
      w: 2.1,
      h: 0.32,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: COLORS.white,
    });
    s6.addShape('roundRect', {
      x: 10.22,
      y: 3.36,
      w: 2.1,
      h: 0.36,
      rectRadius: 0.05,
      fill: { color: COLORS.teal600 },
    });
    s6.addText('Bus 50 %', {
      x: 10.22,
      y: 3.38,
      w: 2.1,
      h: 0.32,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: COLORS.white,
    });

    s6.addText('Situation 2 (+ Taxi)  ·  Ratio V / B = 1 : 1', {
      x: 8.04,
      y: 3.88,
      w: 4.38,
      h: 0.24,
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: COLORS.navy900,
    });
    const sit2 = [
      { label: 'Voiture 33 %', color: COLORS.navy900 },
      { label: 'Bus 33 %', color: COLORS.teal600 },
      { label: 'Taxi 33 %', color: COLORS.amber600 },
    ];
    sit2.forEach((b, idx) => {
      const bx = 8.04 + idx * 1.47;
      s6.addShape('roundRect', {
        x: bx,
        y: 4.18,
        w: 1.38,
        h: 0.36,
        rectRadius: 0.05,
        fill: { color: b.color },
      });
      s6.addText(b.label, {
        x: bx,
        y: 4.2,
        w: 1.38,
        h: 0.32,
        align: 'center',
        fontFace: FONT_SANS,
        fontSize: 9.5,
        bold: true,
        color: COLORS.white,
      });
    });

    s6.addText(
      'Si deux options sont de proches substituts (ex. Bus bleu vs Bus rouge), l’IIA est violée.',
      {
        x: 7.88,
        y: 4.9,
        w: 4.7,
        h: 0.45,
        fontFace: FONT_SANS,
        fontSize: 9.5,
        color: COLORS.slate500,
      }
    );

    // Bottom right box
    addCard(s6, 7.68, 5.62, 5.1, 1.14, COLORS.teal50, COLORS.teal200);
    s6.addText('POURQUOI VÉRIFIER CES CONDITIONS ?', {
      x: 7.88,
      y: 5.74,
      w: 4.7,
      h: 0.22,
      fontFace: FONT_SANS,
      fontSize: 9.5,
      bold: true,
      color: COLORS.teal700,
    });
    s6.addText(
      'Le non-respect de ces hypothèses biaise les Odds Ratios, fausse les p-valeurs et dégrade la précision des probabilités prédites.',
      {
        x: 7.88,
        y: 6.02,
        w: 4.7,
        h: 0.65,
        fontFace: FONT_SANS,
        fontSize: 10.5,
        color: COLORS.slate700,
      }
    );
  }

  // =========================================================================
  // SLIDE 7 — Avantages et Limites
  // =========================================================================
  {
    const s7 = pres.addSlide();
    addSlideHeaderAndFooter(
      s7,
      7,
      'Évaluation',
      'Avantages et Limites',
      'Forces et contraintes de la régression logistique multinomiale'
    );

    const advantages = [
      {
        title: 'Prédiction multi-classes native',
        desc: 'Modélise directement K ≥ 3 catégories sans multiplier des régressions binaires séparées.',
      },
      {
        title: 'Estimation de probabilités calibrées',
        desc: 'Fournit pour chaque observation une probabilité claire par catégorie dont la somme vaut 100 %.',
      },
      {
        title: 'Analyse multivariée simultanée',
        desc: 'Intègre conjointement des variables explicatives quantitatives et qualitatives.',
      },
      {
        title: 'Modèle paramétrique interprétable',
        desc: 'Permet de comprendre l’impact et le sens de chaque variable sur la décision finale.',
      },
    ];

    const limitations = [
      {
        title: 'Hypothèse IIA restrictive',
        desc: 'Suppose que l’ajout d’une nouvelle option ne modifie pas le ratio des chances entre les choix existants.',
      },
      {
        title: 'Sensibilité à la multicolinéarité',
        desc: 'Des variables explicatives fortement corrélées rendent l’estimation des poids instable.',
      },
      {
        title: 'Exigence en volume et qualité de données',
        desc: 'Nécessite un nombre suffisant d’observations dans chacune des catégories étudiées.',
      },
      {
        title: 'Lecture directe des coefficients moins intuitive',
        desc: 'Les scores logarithmiques demandent une transformation en probabilités ou en cotes.',
      },
    ];

    // Left Column: Advantages
    addCard(s7, MARGIN_X, 1.62, 5.95, 5.18, COLORS.white, COLORS.teal200);
    s7.addText('Avantages majeurs', {
      x: MARGIN_X + 0.25,
      y: 1.78,
      w: 4.0,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 15,
      bold: true,
      color: COLORS.navy900,
    });
    s7.addText('Points forts', {
      x: MARGIN_X + 4.3,
      y: 1.82,
      w: 1.4,
      h: 0.26,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 10,
      bold: true,
      color: COLORS.teal700,
    });

    advantages.forEach((adv, idx) => {
      const ay = 2.26 + idx * 1.1;
      addCard(s7, MARGIN_X + 0.25, ay, 5.45, 0.96, COLORS.teal50, COLORS.teal100);
      s7.addText(`0${idx + 1}`, {
        x: MARGIN_X + 0.4,
        y: ay + 0.14,
        w: 0.4,
        h: 0.25,
        fontFace: FONT_MONO,
        fontSize: 10.5,
        bold: true,
        color: COLORS.teal700,
      });
      s7.addText(adv.title, {
        x: MARGIN_X + 0.85,
        y: ay + 0.12,
        w: 4.7,
        h: 0.26,
        fontFace: FONT_SANS,
        fontSize: 12,
        bold: true,
        color: COLORS.navy900,
      });
      s7.addText(adv.desc, {
        x: MARGIN_X + 0.85,
        y: ay + 0.4,
        w: 4.7,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 10,
        color: COLORS.slate600,
      });
    });

    // Right Column: Limitations
    addCard(s7, 6.83, 1.62, 5.95, 5.18, COLORS.white, COLORS.amber200);
    s7.addText('Limites et vigilance', {
      x: 7.08,
      y: 1.78,
      w: 4.0,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 15,
      bold: true,
      color: COLORS.navy900,
    });
    s7.addText('Contraintes', {
      x: 11.13,
      y: 1.82,
      w: 1.4,
      h: 0.26,
      align: 'right',
      fontFace: FONT_MONO,
      fontSize: 10,
      bold: true,
      color: COLORS.amber700,
    });

    limitations.forEach((lim, idx) => {
      const ly = 2.26 + idx * 1.1;
      addCard(s7, 7.08, ly, 5.45, 0.96, COLORS.amber50, COLORS.amber200);
      s7.addText(`0${idx + 1}`, {
        x: 7.23,
        y: ly + 0.14,
        w: 0.4,
        h: 0.25,
        fontFace: FONT_MONO,
        fontSize: 10.5,
        bold: true,
        color: COLORS.amber700,
      });
      s7.addText(lim.title, {
        x: 7.68,
        y: ly + 0.12,
        w: 4.7,
        h: 0.26,
        fontFace: FONT_SANS,
        fontSize: 12,
        bold: true,
        color: COLORS.navy900,
      });
      s7.addText(lim.desc, {
        x: 7.68,
        y: ly + 0.4,
        w: 4.7,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 10,
        color: COLORS.slate600,
      });
    });
  }

  // =========================================================================
  // SLIDE 8 — Conclusion & Merci pour votre attention
  // =========================================================================
  {
    const s8 = pres.addSlide();
    addSlideHeaderAndFooter(
      s8,
      8,
      'Synthèse',
      'Conclusion',
      'Message clé de la présentation et remerciements'
    );

    const takeaways = [
      {
        num: '01',
        title: 'Modéliser plus de deux choix',
        desc: 'Une extension naturelle de la régression binaire pour expliquer simultanément K ≥ 3 catégories nominales.',
      },
      {
        num: '02',
        title: 'Des scores vers les probabilités',
        desc: 'La combinaison d’un score linéaire simple et de Softmax garantit des pourcentages totalisant 100 %.',
      },
      {
        num: '03',
        title: 'Rigueur et interprétabilité',
        desc: 'Sous réserve de respecter ses hypothèses (indépendance, échantillon, IIA), le modèle reste une référence fiable.',
      },
    ];

    takeaways.forEach((tk, idx) => {
      const tx = MARGIN_X + idx * 4.14;
      addCard(s8, tx, 1.62, 3.94, 1.72, COLORS.slate50, COLORS.slate200);
      s8.addText(tk.num, {
        x: tx + 0.2,
        y: 1.76,
        w: 3.54,
        h: 0.24,
        fontFace: FONT_MONO,
        fontSize: 10.5,
        bold: true,
        color: COLORS.teal700,
      });
      s8.addText(tk.title, {
        x: tx + 0.2,
        y: 2.06,
        w: 3.54,
        h: 0.28,
        fontFace: FONT_SANS,
        fontSize: 13,
        bold: true,
        color: COLORS.navy900,
      });
      s8.addText(tk.desc, {
        x: tx + 0.2,
        y: 2.4,
        w: 3.54,
        h: 0.85,
        fontFace: FONT_SANS,
        fontSize: 10.5,
        color: COLORS.slate600,
      });
    });

    // Center-Bottom Conclusion & Merci pour votre attention
    addCard(s8, MARGIN_X, 3.58, CONTENT_W, 3.22, COLORS.teal50, COLORS.teal200);
    s8.addText(
      "La régression logistique multinomiale occupe une place centrale en analyse multivariée : elle permet de comprendre, quantifier et prédire les décisions à choix multiples avec une formulation mathématique accessible et rigoureuse.",
      {
        x: 1.4,
        y: 3.92,
        w: 10.53,
        h: 0.9,
        align: 'center',
        fontFace: FONT_SANS,
        fontSize: 13.5,
        color: COLORS.slate700,
      }
    );

    s8.addShape('line', {
      x: 5.9,
      y: 5.02,
      w: 1.53,
      h: 0,
      line: { color: COLORS.teal200, width: 1.5 },
    });

    s8.addText('Merci pour votre attention', {
      x: 1.2,
      y: 5.25,
      w: 10.93,
      h: 0.65,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 30,
      bold: true,
      color: COLORS.navy900,
    });

    s8.addText('Place aux questions et à la discussion', {
      x: 1.2,
      y: 5.98,
      w: 10.93,
      h: 0.35,
      align: 'center',
      fontFace: FONT_SANS,
      fontSize: 13,
      bold: true,
      color: COLORS.teal800,
    });
  }

  return pres;
}

async function fetchImageAsDataUrl(imageUrl: string): Promise<string | null> {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(typeof reader.result === 'string' ? reader.result : null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export const PPTX_FILENAME =
  'Analyse_Multivariee_Regression_Logistique_Multinomiale.pptx';

/**
 * Generates and triggers download of the 8-slide PowerPoint (.pptx) file in the browser.
 */
export async function downloadPresentationPptx(): Promise<void> {
  const heroImageDataUrl = await fetchImageAsDataUrl(
    '/src/assets/images/multivariate_classification_visual_1796067208097.jpg'
  );
  const pres = buildPresentationDeck({ heroImageDataUrl });
  await pres.writeFile({ fileName: PPTX_FILENAME });
}

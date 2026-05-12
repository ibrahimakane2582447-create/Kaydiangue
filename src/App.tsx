/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  GraduationCap,
  ChevronRight,
  ArrowLeft,
  Search,
  BookA,
  LineChart,
  Cpu,
  Microscope,
  Languages,
  Calculator,
  FlaskConical,
  Globe2,
  Dumbbell,
  BookMarked,
  FileText,
  Layers,
  Moon,
  Sun,
} from "lucide-react";

type Level = "college" | "lycee" | null;

type ClassItem = {
  id: string;
  name: string;
  desc: string;
  hasSeries?: boolean;
};

const collegeClasses: ClassItem[] = [
  { id: "6e", name: "6ème", desc: "Cycle d'adaptation" },
  { id: "5e", name: "5ème", desc: "Cycle central" },
  { id: "4e", name: "4ème", desc: "Cycle central" },
  { id: "3e", name: "3ème", desc: "Cycle d'orientation" },
];

const lyceeClasses: ClassItem[] = [
  { id: "2nde", name: "Seconde", desc: "Détermination", hasSeries: true },
  { id: "1ere", name: "Première", desc: "Spécialisation", hasSeries: true },
  { id: "tle", name: "Terminale", desc: "Préparation au Bac", hasSeries: true },
];

const seriesList = [
  {
    id: "sci",
    name: "Série Scientifique",
    letters: "(S / C / D)",
    icon: Search,
    color: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    id: "lit",
    name: "Série Littéraire",
    letters: "(L / A)",
    icon: BookA,
    color: "bg-purple-50 text-purple-600 border-purple-200",
  },
  {
    id: "eco",
    name: "Série Économique",
    letters: "(ES / B)",
    icon: LineChart,
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
  },
  {
    id: "tech",
    name: "Série Technique",
    letters: "(G / T)",
    icon: Cpu,
    color: "bg-amber-50 text-amber-600 border-amber-200",
  },
];

const subjects = [
  {
    id: "maths",
    name: "Mathématiques",
    icon: Calculator,
    color: "bg-blue-50 text-blue-600",
    hoverBorder: "hover:border-blue-400",
  },
  {
    id: "pc",
    name: "Physique-Chimie",
    icon: FlaskConical,
    color: "bg-purple-50 text-purple-600",
    hoverBorder: "hover:border-purple-400",
  },
  {
    id: "svt",
    name: "S.V.T",
    icon: Microscope,
    color: "bg-emerald-50 text-emerald-600",
    hoverBorder: "hover:border-emerald-400",
  },
  {
    id: "fr",
    name: "Français",
    icon: BookA,
    color: "bg-rose-50 text-rose-600",
    hoverBorder: "hover:border-rose-400",
  },
  {
    id: "hg",
    name: "Histoire-Géographie",
    icon: Globe2,
    color: "bg-amber-50 text-amber-600",
    hoverBorder: "hover:border-amber-400",
  },
  {
    id: "ang",
    name: "Anglais",
    icon: Languages,
    color: "bg-indigo-50 text-indigo-600",
    hoverBorder: "hover:border-indigo-400",
  },
  {
    id: "eps",
    name: "E.P.S",
    icon: Dumbbell,
    color: "bg-teal-50 text-teal-600",
    hoverBorder: "hover:border-teal-400",
  },
];

const programSVT6e = [
  {
    part: "Première Partie : SCIENCES DE LA VIE",
    themes: [
      {
        title: "THÈME 1 : ENVIRONNEMENT",
        lessons: [
          "Leçon 1 : À la découverte de notre environnement",
          "Leçon 2 : Classification et répartition des êtres vivants",
          "Leçon 3 : Les relations dans l’environnement",
        ],
      },
      {
        title: "THÈME 2 : PRODUCTION D’ALIMENTS",
        lessons: [
          "Leçon 4 : La production d’aliments par les végétaux chlorophylliens",
          "Leçon 5 : Amélioration de la production d’aliments par les animaux et les végétaux chlorophylliens",
        ],
      },
      {
        title: "THÈME 3 : FONCTION DE RELATION : LE DEPLACEMENT",
        lessons: [
          "Leçon 6 : Déplacement chez les animaux : Adaptation aux déplacements en milieu terrestre",
          "Adaptation aux déplacements en milieu aérien",
          "Adaptation aux déplacements en milieu aquatique",
        ],
      },
      {
        title:
          "THÈME 4 : FONCTION DE REPRODUCTION : PRODUCTION DE NOUVELLES PLANTES",
        lessons: [
          "Leçon 7 : Introduction aux notions de cellules et division cellulaire",
          "Leçon 8 : Comment obtenir une nouvelle plante ?",
        ],
      },
      {
        title: "THÈME 5 : LES AGRESSIONS CONTRE L’HOMME",
        lessons: [
          "Leçon 9 : Le paludisme",
          "Leçon 10 : L’ascaridiase",
          "Leçon 11 : Le choléra",
        ],
      },
    ],
  },
  {
    part: "Deuxième Partie : SCIENCES DE LA TERRE",
    themes: [
      {
        title: "THÈME 6 : LES PAYSAGES",
        lessons: [
          "Leçon 12 : Les éléments du paysage et la diversité des paysages",
        ],
      },
    ],
  },
];

const programFR6e = [
  {
    part: "Première Partie : GRAMMAIRE",
    themes: [
      {
        title: "Communication",
        lessons: [
          "L'alphabet phonétique international",
          "Le schéma de la communication",
        ],
      },
      {
        title: "La Phrase Simple",
        lessons: [
          "Types et formes de phrases",
          "Les constituants : Le groupe nominal et le groupe verbal",
        ],
      },
      {
        title: "Le Groupe Nominal",
        lessons: [
          "Les déterminants",
          "Le nom : classification, genre et nombre",
          "L'adjectif qualificatif : formes, fonctions, places, degrés",
          "Le complément du nom",
          "L'apposition",
        ],
      },
      {
        title: "Le Groupe Verbal",
        lessons: [
          "Les formes du verbe",
          "Verbes transitifs et verbes intransitifs",
          "Les compléments d'objet",
          "Les compléments circonstanciels",
          "L'attribut",
          "L'adverbe",
        ],
      },
      {
        title: "La Phrase Complexe",
        lessons: ["Juxtaposition, coordination, subordination"],
      },
    ],
  },
  {
    part: "Deuxième Partie : VOCABULAIRE",
    themes: [
      {
        title: "Formation et sens des mots",
        lessons: [
          "La dérivation et la composition",
          "La formation des adjectifs, verbes et adverbes",
          "La famille de mots",
          "Sens propre et sens figuré",
          "La personnification",
        ],
      },
    ],
  },
  {
    part: "Troisième Partie : ORTHOGRAPHE",
    themes: [
      {
        title: "Les Accords",
        lessons: [
          "Accords en genre et en nombre du nom",
          "Accords en genre et en nombre de l'adjectif",
          "Les accords de l'adjectif de couleur",
          "Les accords dans le groupe verbal",
          "Accords du participe passé avec avoir et être",
        ],
      },
      {
        title: "Signes et Valeurs",
        lessons: [
          "La ponctuation : signes et valeurs",
          "L'accentuation",
          "Les homonymes et les homophones grammaticaux",
        ],
      },
    ],
  },
  {
    part: "Quatrième Partie : CONJUGAISON",
    themes: [
      {
        title: "Les Verbes et Modes",
        lessons: [
          "Le groupe des verbes",
          "Le mode indicatif et ses formes",
          "Le présent du subjonctif",
          "Le présent du conditionnel",
          "Le présent et le passé de l'impératif",
        ],
      },
    ],
  },
  {
    part: "Cinquième Partie : EXPRESSION ÉCRITE",
    themes: [
      {
        title: "Pratique de l'écriture",
        lessons: [
          "Classe et sens des mots dans la phrase",
          "Les registres de langue",
          "Le texte narratif",
          "La description et le portrait",
          "La lettre personnelle",
        ],
      },
      {
        title: "Étude d'œuvre",
        lessons: ["Œuvre intégrale : Le Pagne Noir (Bernard Dadié)"],
      },
    ],
  },
];

export default function App() {
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const [selectedSerie, setSelectedSerie] = useState<any | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<any | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleClassClick = (cls: ClassItem) => {
    setSelectedClass(cls);
    setSelectedSerie(null);
    setSelectedSubject(null);
    setSelectedLesson(null);
  };

  const handleSeriesClick = (serie: any) => {
    setSelectedSerie(serie);
    setSelectedSubject(null);
    setSelectedLesson(null);
  };

  const handleSubjectClick = (subject: any) => {
    setSelectedSubject(subject);
    setSelectedLesson(null);
  };

  const currentProgram =
    selectedSubject?.id === "svt" && selectedClass?.id === "6e"
      ? programSVT6e
      : selectedSubject?.id === "fr" && selectedClass?.id === "6e"
        ? programFR6e
        : [];

  const lessonContent: Record<string, React.ReactNode> = {
    "Leçon 1 : À la découverte de notre environnement": (
      <div className="space-y-6">
        <div className="bg-emerald-50 dark:bg-emerald-900/40 rounded-2xl p-6 border border-emerald-100 dark:border-emerald-800/60">
          <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 mb-3">
            Introduction
          </h3>
          <p className="text-emerald-900 dark:text-emerald-100 leading-relaxed">
            Lorsque nous sortons de la salle de classe pour observer la cour de
            l'école, un champ, une forêt ou même une rue animée de Dakar ou de
            Ziguinchor, nous voyons une multitude de choses. Tout cet espace qui
            nous entoure et avec lequel nous interagissons au quotidien
            s'appelle <strong>l'environnement</strong>. Mais de quoi est-il
            exactement composé ? Et comment tous ces éléments interagissent-ils
            entre eux ? C'est ce que nous allons découvrir dans cette première
            leçon.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-4 mb-6">
            I. Quelles sont les composantes de notre environnement ?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            En observant attentivement un paysage, on peut classer tout ce qui
            s'y trouve en trois grandes catégories.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded px-2 py-0.5 text-sm">
                  1
                </span>
                Le monde vivant (Les êtres vivants)
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-3">
                Le monde vivant regroupe tous les organismes qui ont la capacité
                de vivre. On les divise généralement en plusieurs groupes :
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
                <li>
                  <strong>La faune (les animaux) :</strong> Ce sont tous les
                  animaux, qu'ils soient grands (lions, moutons, vaches), petits
                  (lézards, oiseaux, poissons) ou minuscules (insectes comme les
                  fourmis ou les criquets).
                </li>
                <li>
                  <strong>La flore (les végétaux) :</strong> Ce sont toutes les
                  plantes. Au Sénégal, on peut citer les grands arbres comme le
                  baobab ou le manguier, mais aussi les arbustes, les herbes
                  sauvages et les cultures (mil, arachide).
                </li>
                <li>
                  <strong>Les micro-organismes :</strong> Ce sont des êtres
                  vivants invisibles à l'œil nu (bactéries, champignons
                  microscopiques). Bien qu'on ne les voie pas, ils sont présents
                  partout, notamment dans le sol où ils jouent un rôle essentiel
                  pour décomposer les feuilles mortes.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded px-2 py-0.5 text-sm">
                  2
                </span>
                Les composantes minérales (Le non-vivant naturel)
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-3">
                Ce sont les éléments naturels qui n'ont jamais été en vie. Ils
                forment le cadre physique dans lequel évoluent les êtres
                vivants. Ils comprennent :
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
                <li>
                  <strong>Les éléments solides :</strong> Le sol (le sable, la
                  terre argileuse), les roches, les cailloux.
                </li>
                <li>
                  <strong>Les éléments liquides :</strong> L'eau (qui forme les
                  rivières, les fleuves comme le fleuve Sénégal, l'océan, les
                  mares ou même la pluie).
                </li>
                <li>
                  <strong>Les éléments gazeux :</strong> L'air que nous
                  respirons.
                </li>
                <li>
                  <strong>Les éléments climatiques :</strong> La lumière du
                  soleil et la température de l'air.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded px-2 py-0.5 text-sm">
                  3
                </span>
                Les réalisations humaines (Les aménagements)
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-3">
                L'Homme fait partie du monde vivant, mais il a une particularité
                : il modifie fortement son environnement pour répondre à ses
                besoins (se loger, se nourrir, se déplacer). Ces modifications
                sont les réalisations humaines.
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
                <li>
                  <strong>Exemples :</strong> Les maisons, les routes
                  goudronnées, les ponts, les écoles, les champs cultivés, les
                  puits, les véhicules, etc.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-4 mb-6">
            II. Comment faire la différence entre le vivant et le non-vivant ?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-4">
            Parfois, il peut sembler difficile de savoir si une chose est
            vivante ou non. Pour être classé dans le "monde vivant", un élément
            doit posséder certaines caractéristiques fondamentales.
          </p>
          <p className="text-slate-600 dark:text-slate-300 mb-4 font-semibold">
            Un être vivant est défini par un cycle de vie. Tout être vivant est
            capable de :
          </p>
          <ol className="list-decimal list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4 mb-6">
            <li>
              <strong>Naître :</strong> Il provient d'un autre être vivant (une
              graine qui germe, un œuf qui éclot, un bébé qui naît).
            </li>
            <li>
              <strong>Se nourrir et respirer :</strong> Il a besoin de prendre
              des éléments dans son milieu pour survivre.
            </li>
            <li>
              <strong>Grandir :</strong> Il augmente de taille et de poids.
            </li>
            <li>
              <strong>Se reproduire :</strong> Il peut donner naissance à
              d'autres êtres vivants de la même espèce.
            </li>
            <li>
              <strong>Mourir :</strong> Son cycle de vie a une fin.
            </li>
          </ol>
          <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-white mb-2">
              Exemple comparatif :
            </h4>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-2">
              <li>
                <strong>Un oiseau</strong> naît d'un œuf, mange des insectes,
                respire l'air, grandit, fait des petits et finit par mourir :{" "}
                <strong>c'est un être vivant</strong>.
              </li>
              <li>
                <strong>Un caillou</strong> ne se nourrit pas, ne grandit pas et
                ne se reproduit pas :{" "}
                <strong>c'est une composante minérale</strong>.
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-4 mb-6">
            III. Les relations entre les éléments de l'environnement
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Les différentes composantes de notre environnement ne sont pas
            isolées. Elles sont liées par de nombreuses relations indispensables
            à la vie.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded px-2 py-0.5 text-sm">
                  1
                </span>
                Les relations entre les êtres vivants
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-3">
                Les êtres vivants dépendent les uns des autres, principalement
                pour se nourrir. C'est ce qu'on appelle les{" "}
                <strong>relations alimentaires</strong> ou{" "}
                <strong>chaînes alimentaires</strong>.
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
                <li>
                  <strong>Exemple de chaîne alimentaire :</strong> L'herbe
                  (végétal) est mangée par le criquet (animal herbivore). Le
                  criquet est ensuite mangé par la grenouille (animal
                  carnivore), qui peut elle-même être mangée par un serpent.
                </li>
                <li>
                  <strong>
                    La relation de reproduction ou de protection :
                  </strong>{" "}
                  L'oiseau utilise les branches de l'arbre (un autre être
                  vivant) pour construire son nid et protéger ses petits.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded px-2 py-0.5 text-sm">
                  2
                </span>
                Les relations entre les êtres vivants et les composantes
                minérales
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-3">
                Les êtres vivants ont un besoin absolu des éléments minéraux
                pour survivre :
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
                <li>
                  <strong>Pour se nourrir et grandir :</strong> Les plantes
                  puisent l'eau et les sels minéraux dans le sol grâce à leurs
                  racines. Elles ont aussi besoin de la lumière du soleil pour
                  vivre.
                </li>
                <li>
                  <strong>Pour respirer :</strong> Les animaux terrestres et les
                  humains respirent l'oxygène contenu dans l'air. Les poissons
                  respirent l'oxygène dissous dans l'eau.
                </li>
                <li>
                  <strong>Pour se déplacer et se fixer :</strong> Le sol sert de
                  support aux racines des arbres et de lieu de déplacement pour
                  de nombreux animaux.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded px-2 py-0.5 text-sm">
                  3
                </span>
                Les relations entre l'Homme et son environnement
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-3">
                L'Homme interagit constamment avec son milieu. Ses actions
                peuvent avoir deux types d'impacts :
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-4">
                <li>
                  <strong>Les actions positives (protection) :</strong> Créer
                  des réserves naturelles (comme le Parc de Niokolo-Koba),
                  reboiser en plantant des arbres (comme la Grande Muraille
                  Verte au Sénégal), ou trier ses déchets.
                </li>
                <li>
                  <strong>Les actions négatives (dégradation) :</strong> Couper
                  trop d'arbres (déforestation), polluer l'eau des rivières avec
                  des déchets plastiques ou des produits chimiques, provoquer
                  des feux de brousse.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/30 rounded-2xl p-6 border border-blue-100 dark:border-blue-800/50 shadow-sm">
          <h3 className="text-xl font-bold text-blue-800 dark:text-blue-300 mb-4 bg-white dark:bg-blue-900/50 inline-block px-4 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800 mt-2">
            Bilan et mots-clés à retenir
          </h3>
          <ul className="space-y-3 text-blue-900 dark:text-blue-100 ml-2">
            <li>
              <strong className="text-blue-700 dark:text-blue-300">
                Environnement :
              </strong>{" "}
              Tout ce qui nous entoure. Il est composé d'êtres vivants, de
              composantes minérales et de réalisations humaines.
            </li>
            <li>
              <strong className="text-blue-700 dark:text-blue-300">
                Être vivant :
              </strong>{" "}
              Élément qui naît, se nourrit, grandit, se reproduit et meurt.
            </li>
            <li>
              <strong className="text-blue-700 dark:text-blue-300">
                Composante minérale :
              </strong>{" "}
              Élément naturel non-vivant (eau, roche, air).
            </li>
            <li>
              <strong className="text-blue-700 dark:text-blue-300">
                Chaîne alimentaire :
              </strong>{" "}
              Suite d'êtres vivants dans laquelle chacun est mangé par celui qui
              le suit.
            </li>
          </ul>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-6 border border-amber-200 dark:border-amber-800/50 shadow-sm">
          <h4 className="text-lg font-bold text-amber-800 dark:text-amber-400 mb-3">
            Exercice d'application (à faire mentalement) :
          </h4>
          <p className="text-amber-900 dark:text-amber-100 italic border-l-4 border-amber-300 dark:border-amber-600 pl-4 py-1">
            Dans la liste suivante, classez les éléments en trois colonnes
            (Vivant / Minéral / Réalisation humaine) : Un manguier - Une voiture
            - Le sable - Un mouton - La pluie - Une école - Une fourmi.
          </p>
        </div>
      </div>
    ),
    "Leçon 2 : Classification et répartition des êtres vivants": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Etablir une classification simple des végétaux à partir de
              critères à déterminer et de critères déterminés.
            </li>
            <li>
              Etablir une classification simple des animaux à partir de critères
              à déterminer et de critères déterminés.
            </li>
            <li>
              Etablir une relation entre la répartition des êtres vivants et les
              facteurs du milieu.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <ol className="space-y-4 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  Cite deux exemples d'êtres vivants vertébrés et deux exemples
                  d'invertébrés.
                </li>
                <li>
                  Cite trois critères de répartition des êtres vivants dans le
                  milieu.
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Recopie les phrases et complète les pointillés par les
                caractéristiques des êtres vivants correspondants : nue,
                racines, feuilles, soudées, indépendantes, tige, chlorophylle,
                nageoires.
              </p>
              <ul className="space-y-3 list-disc list-inside text-slate-600 ml-2">
                <li>
                  Les Lichens sont des plantes qui n'ont pas de ...... et de
                  .............. Ils ont de la .........................qui leur
                  permet de faire la photosynthèse
                </li>
                <li>Les batraciens ont une peau .................</li>
                <li>
                  Les reptiles ont une peau couverte d'écailles
                  ..............................
                </li>
                <li>
                  Les algues n'ont ni ..............., ni..............,
                  ni.........mais ont de la ............................ et sont
                  des plantes chlorophylliennes.
                </li>
                <li>
                  Les poissons ont un corps couvert d'écailles...........et ils
                  se déplacent à l'aide de...........
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 3 : Les relations dans l’environnement": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Identifier les différents types de relations observés lors de la
              sortie.
            </li>
            <li>
              Décrire les différents types de relations observés lors de la
              sortie.
            </li>
            <li>Compléter les observations par une analyse de documents.</li>
            <li>
              Identifier les différents types d'interrelations observés lors de
              la sortie.
            </li>
            <li>
              Décrire les actions utiles et les actions néfastes observées.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Recopie chaque phrase puis complète-la par le type de relation
                qui convient :
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  C'est une relation dans laquelle un être vivant se nourrit aux
                  dépends d'un autre sans le tuer immédiatement :
                  ........................
                </li>
                <li>
                  C'est une relation dans laquelle un être vivant tue un autre
                  être vivant pour le manger : ........................
                </li>
                <li>
                  Une forme de relation dans laquelle des êtres vivants
                  s'associent pour un objectif commun : ........................
                </li>
                <li>
                  C'est une relation dans laquelle chaque être vivant tire un
                  bénéfice : ........................
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                En utilisant les chiffres et les lettres, associe chaque lettre
                d'un mot de la colonne I au chiffre de la colonne II
                correspondant à sa définition. Exemple : F-3
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-3xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Colonne I
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Colonne II
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  A- prédateur ;
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  1- un animal qui se nourrit aux dépens d'un animal.
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  B- herbivore ;
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  2- un animal qui tue et dévore sa proie.
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  C- carnivore ;
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  3- profite de la relation avec l'autre sans lui causer de tort
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  D- parasite ;
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  4- une association obligatoire à bénéfice réciproque
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  E- symbiose ;
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  5- un animal qui se nourrit de chair
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700">
                  F- commensal
                </div>
                <div className="p-3 text-slate-600">
                  6- un animal qui se nourrit d'herbe
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 4 : La production d’aliments par les végétaux chlorophylliens": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>Démontrer la production de matière</li>
            <li>
              Expliquer des résultats expérimentaux réalisés en classe ou
              relatés par des documents portant sur l'importance des plantes
              vertes.
            </li>
            <li>Expliquer l'importance des végétaux chlorophylliens.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <ol className="space-y-4 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  Définis les mots ou groupes de mots suivants : végétal
                  chlorophyllien, plante autotrophe et plante hétérotrophe.
                </li>
                <li>
                  Cite un exemple de végétal autotrophe et un exemple de végétal
                  hétérotrophe.
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Parmi les affirmations suivantes, certaines sont exactes et
                d'autres inexactes. Recopie chaque affirmation exacte et corrige
                les affirmations inexactes.
              </p>
              <ul className="space-y-3 list-none text-slate-600 ml-2">
                <li>
                  <span className="font-medium mr-2">a)</span>Les végétaux
                  chlorophylliens se nourrissent de substances organiques.
                </li>
                <li>
                  <span className="font-medium mr-2">b)</span>En présence de la
                  lumière, les plantes vertes absorbent du dioxyde de carbone.
                </li>
                <li>
                  <span className="font-medium mr-2">c)</span>Les végétaux
                  chlorophylliens produisent des aliments à partir de substances
                  organiques.
                </li>
                <li>
                  <span className="font-medium mr-2">d)</span>Les végétaux
                  chlorophylliens absorbent de l'oxygène pour produire des
                  aliments.
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 3
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Réponds aux questions suivantes :
              </p>
              <ul className="space-y-3 list-none text-slate-600 ml-2">
                <li>
                  <span className="font-medium mr-2">a)</span>Les végétaux
                  chlorophylliens sont-ils autotrophes ou hétérotrophes ?
                  Justifie ta réponse.
                </li>
                <li>
                  <span className="font-medium mr-2">b)</span>De quoi se nourrit
                  un végétal chlorophyllien ?
                </li>
                <li>
                  <span className="font-medium mr-2">c)</span>Quelle énergie
                  permet aux végétaux chlorophylliens de produire leur matière
                  organique
                </li>
                <li>
                  <span className="font-medium mr-2">d)</span>À quoi sert la
                  chlorophylle ?
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 5 : Amélioration de la production d’aliments par les animaux et les végétaux chlorophylliens":
      (
        <div className="space-y-6">
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-3">
              Objectifs spécifiques
            </h3>
            <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
              <li>
                Expliquer la notion de production de matière par les animaux
              </li>
              <li>
                Identifier les conditions nécessaires et les techniques
                utilisées pour améliorer la production chez les végétaux et chez
                les animaux.
              </li>
              <li>Recueillir des informations</li>
              <li>S'exprimer par écrit ou oralement</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
              Maitrise des connaissances
            </h3>

            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  Exercice 1
                </h4>
                <ul className="space-y-4 list-none text-slate-600 ml-2">
                  <li>
                    <span className="font-bold mr-2">A.</span>Définis les mots
                    ou groupes de mots suivants : croisement, élevage intensif ;
                    produit phytosanitaire et insémination artificielle
                  </li>
                  <li>
                    <span className="font-bold mr-2">B.</span>Réponds aux
                    questions suivantes :
                    <ol className="list-decimal list-inside ml-6 mt-2 space-y-2">
                      <li>Cite trois avantages de l'élevage moderne</li>
                      <li>
                        Rappelle deux conditions d'amélioration de la production
                        d'aliments par les animaux
                      </li>
                      <li>
                        Cite trois techniques utilisées en agriculture moderne,
                        pour améliorer la production d'aliments
                      </li>
                    </ol>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  Exercice 2
                </h4>
                <p className="text-slate-600 mb-4 ml-2">
                  Utilise les groupes de mots correspondant à chaque numéro pour
                  construire une phrase exprimant une idée en rapport avec
                  l'amélioration de la production d'aliments.
                </p>
                <ul className="space-y-3 list-none text-slate-600 ml-2">
                  <li>
                    <span className="font-medium mr-2">1 :</span>apports
                    nutritifs, végétaux, amélioration de la qualité et de la
                    quantité, aliments.
                  </li>
                  <li>
                    <span className="font-medium mr-2">2 :</span>insémination
                    artificielle, élevage, amélioration, race, production
                    d'aliments.
                  </li>
                  <li>
                    <span className="font-medium mr-2">3 :</span>micro
                    jardinage, environnement, production, respecte, améliorer.
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  Exercice 3
                </h4>
                <p className="text-slate-600 mb-4 ml-2">
                  Associe le numéro de chaque mot ou groupe de mots de la
                  première colonne à la lettre correspondant à sa définition
                  dans la deuxième colonne. Exemple : 5-b
                </p>
                <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-3xl">
                  <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                    Mots ou groupe de mots
                  </div>
                  <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                    Définitions
                  </div>

                  <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                    1. Sélection
                  </div>
                  <div className="p-3 border-b border-slate-200 text-slate-600">
                    a. union d'un mâle et d'une femelle
                  </div>

                  <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                    2. Insémination artificielle
                  </div>
                  <div className="p-3 border-b border-slate-200 text-slate-600">
                    b. protection des végétaux
                  </div>

                  <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                    3. Croisement
                  </div>
                  <div className="p-3 border-b border-slate-200 text-slate-600">
                    c. améliore la race bovine
                  </div>

                  <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                    4. Soin vétérinaire
                  </div>
                  <div className="p-3 border-b border-slate-200 text-slate-600">
                    d. améliore la race
                  </div>

                  <div className="p-3 border-r border-slate-200 text-slate-700">
                    5. soins phytosanitaires
                  </div>
                  <div className="p-3 text-slate-600">
                    e. améliore la santé des animaux
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    "Leçon 6 : Déplacement chez les animaux : Adaptation aux déplacements en milieu terrestre":
      (
        <div className="space-y-6">
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-3">
              Objectifs spécifiques
            </h3>
            <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
              <li>
                Identifier pour chaque type de milieu les modes de déplacements
                à partir d'observation du réel ou de documents.
              </li>
              <li>
                Décrire pour chaque milieu un mode de déplacement, à partir
                d'observation du réel ou de documents.
              </li>
              <li>
                Décrire l'organisation du membre locomoteur pour chaque mode de
                déplacement.
              </li>
              <li>Réaliser un schéma fonctionnel du membre locomoteur.</li>
              <li>
                Relier l'organisation des organes locomoteurs et le mode de
                déplacement des animaux, déduire le type d'adaptation.
              </li>
              <li>
                Comparer les membres et la forme des animaux ayant des modes de
                déplacement différents pour ressortir le type d'adaptation.
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
              Maitrise des connaissances
            </h3>

            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  Exercice 1
                </h4>
                <p className="text-slate-600 mb-4 ml-2">
                  A partir de chaque groupe de mots numéroté de 1 à 4, construis
                  une phrase correcte
                </p>
                <ol className="space-y-2 list-decimal list-inside text-slate-600 ml-2">
                  <li>
                    Le Mode - est - le saut - du lapin - de deplacement - en
                    milieu terrestre.
                  </li>
                  <li>
                    La Course - du cheval - en milieu terrestre - les modes - la
                    marche - et -sont- de deplacement .
                  </li>
                  <li>
                    le sol dur - d'appui - une surface - est - pour la course.
                  </li>
                  <li>Le serpent-en rampant-se deplace.</li>
                </ol>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  Exercice 2
                </h4>
                <p className="text-slate-600 mb-4 ml-2">
                  Recopie le tableau puis mets une croix (x) dans la case qui
                  correspond au mode de déplacement de chaque animal.
                </p>
                <div className="mt-5 grid grid-cols-4 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-2xl">
                  <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-slate-700">
                    Animaux
                  </div>
                  <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                    Rampe
                  </div>
                  <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                    Marche
                  </div>
                  <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                    Saut
                  </div>

                  {[
                    "Crocodile",
                    "Kangourou",
                    "Singe",
                    "Vache",
                    "Mouton",
                    "Serpent",
                    "Grenouille",
                  ].map((animal, i, arr) => (
                    <React.Fragment key={animal}>
                      <div
                        className={`p-3 border-r border-slate-200 text-slate-700 ${i !== arr.length - 1 ? "border-b" : ""}`}
                      >
                        {animal}
                      </div>
                      <div
                        className={`p-3 border-r border-slate-200 ${i !== arr.length - 1 ? "border-b" : ""}`}
                      ></div>
                      <div
                        className={`p-3 border-r border-slate-200 ${i !== arr.length - 1 ? "border-b" : ""}`}
                      ></div>
                      <div
                        className={`p-3 border-slate-200 ${i !== arr.length - 1 ? "border-b" : ""}`}
                      ></div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  Exercice 3
                </h4>
                <p className="text-slate-600 mb-4 ml-2">
                  Recopie ces trois phrases et complète chacune d'elle par un
                  des mots suivants : appui ; suspension et réception.
                </p>
                <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                  <li>
                    Quand les pattes de devant (antérieures) touchent le sol
                    après la suspension, le lapin est
                    en...................................
                  </li>
                  <li>
                    Lorsque toutes les pattes touchent le sol, le lapin est
                    en.........................
                  </li>
                  <li>
                    Lorsqu'aucun membre ne touche le sol, le lapin est
                    en....................................
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      ),
    "Adaptation aux déplacements en milieu aérien": (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <ol className="space-y-4 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  Definis les termes suivants : Aérodynamique - Envol -
                  atterrissage.
                </li>
                <li>
                  <span className="inline-block mb-3">
                    En utlisant les chiffres et les lettres, associe chaque mot
                    à sa définition. Exemple 4 - d
                  </span>
                  <div className="grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-2xl ml-4">
                    <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-slate-700">
                      Mots :
                    </div>
                    <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-slate-700">
                      Définitions :
                    </div>

                    <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                      1-Air
                    </div>
                    <div className="p-3 border-b border-slate-200 text-slate-600">
                      a- mode de deplacement en milieu aérien
                    </div>

                    <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                      2-Vol
                    </div>
                    <div className="p-3 border-b border-slate-200 text-slate-600">
                      b- Organe actif avec des muscles puissants.
                    </div>

                    <div className="p-3 border-r border-slate-200 text-slate-700">
                      3-Aile
                    </div>
                    <div className="p-3 text-slate-600">
                      c- milieu dans lequel peuvent se déplacer les oiseaux.
                    </div>
                  </div>
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Recopie chaque groupe de mots et souligne celui qui n'a aucun
                rapport avec les autres
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>Atterrissage-envol-marche-vol.</li>
                <li>Air-aérodynamique-aile-patte.</li>
                <li>Aérien-sol-aile-vol.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    ),
    "Adaptation aux déplacements en milieu aquatique": (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <ol className="space-y-4 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  Définis les termes suivants : Hydrodynamique ; nageoires ;
                  flottaison ; surface d'appui en milieu aquatique.
                </li>
                <li>
                  <span className="inline-block mb-3">
                    Recopie les bonnes réponses et corrige celles qui sont
                    inexactes :
                  </span>
                  <ul className="space-y-3 list-none text-slate-600 ml-6">
                    <li>
                      <span className="font-medium mr-2">a.</span>Le poisson est
                      un vertébré terrestre au corps aérodynamique.
                    </li>
                    <li>
                      <span className="font-medium mr-2">b.</span>Les nageoires
                      dorsale et anale permettent la stabilité verticale du
                      poisson.
                    </li>
                    <li>
                      <span className="font-medium mr-2">c.</span>Seuls les
                      poissons sont les animaux adaptés à la nage.
                    </li>
                  </ul>
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  En utilisant les chiffres, annote le document ci-contre (image
                  de poisson).
                </li>
                <li>Indique le rôle des organes 1 et 2.</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Compétences méthodologiques
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Le document ci-dessous représente les pattes du Canard et de la
                grenouille.
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>Compare les pattes de ces animaux.</li>
                <li>
                  Déduis le mode de déplacement commun à des deux animaux.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 7 : Introduction aux notions de cellules et division cellulaire": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Réaliser une préparation microscopique d'épiderme de bulbe
              d'oignon et d'infusoires
            </li>
            <li>
              Observer ces préparations au microscope optique ou des
              photographies pour découvrir la notion de cellule
            </li>
            <li>Définir la notion de cellule</li>
            <li>Réaliser un dessin d'observation des cellules</li>
            <li>
              Découvrir puis définir les notions de division cellulaire,
              division binaire ou scissiparité, bourgeonnement, à partir de
              l'observation de la préparation d'infusoires ou à partir de
              microphotographies
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Les lettres A, B, C, D, E et F représentent les étapes à suivre
                pour réaliser une préparation microscopique d'épiderme d'oignon.
                Ces étapes sont données dans le désordre.
              </p>
              <ul className="space-y-3 list-none text-slate-600 ml-2">
                <li>
                  <span className="font-bold mr-2">A.</span>Prendre la lamelle
                  par deux de ses côtés et la déposer, par un troisième côté,
                  contre la lame.
                </li>
                <li>
                  <span className="font-bold mr-2">B.</span>Lâcher doucement la
                  lamelle pour éviter de piéger des bulles d'air.
                </li>
                <li>
                  <span className="font-bold mr-2">C.</span>A l'aide d'une pince
                  fine, prélever de petits fragments (environ 2mm2) de la fine
                  pellicule (épiderme) qui recouvre la partie interne d'une
                  écaille charnue (tunique) de bulbe d'oignon.
                </li>
                <li>
                  <span className="font-bold mr-2">D.</span>A l'aide de la pince
                  fine, placer ensuite le fragment d'épiderme sur la goutte, la
                  face externe de l'épiderme vers le haut.
                </li>
                <li>
                  <span className="font-bold mr-2">E.</span>Déposer à l'aide
                  d'un compte-gouttes une petite goutte d'eau au centre de la
                  lame.
                </li>
                <li>
                  <span className="font-bold mr-2">F.</span>Approcher la lamelle
                  au contact du liquide, tout en la maintenant oblique par
                  rapport à la lame.
                </li>
              </ul>
              <p className="text-slate-600 mt-4 ml-2">
                En utilisant les lettres A, B, C, D, E et F, reconstitue l'ordre
                chronologique qui permet la réalisation d'une préparation
                microscopique d'épiderme d'oignon sur votre copie.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Associe le numéro de chaque mot ou groupe de mots de la colonne
                A à la lettre correspondant à sa définition de la colonne B.
                Exemple 1 - D
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-3xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Colonne A
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Colonne B
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  1. Bourgeonnement
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  A. assure la reproduction des cellules
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  2. Scissiparité
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  B. plus petite partie d'un être vivant
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  3. Division cellulaire
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  C. une cellule donne deux cellules en se coupant en deux
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700">
                  4. Cellule
                </div>
                <div className="p-3 text-slate-600">
                  D. La cellule mère émet un bourgeon
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 8 : Comment obtenir une nouvelle plante ?": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Formuler des hypothèses en vue de déterminer les conditions
              indispensables à la germination
            </li>
            <li>
              Proposer un protocole expérimental pour tester les hypothèses
            </li>
            <li>Réaliser des expériences pour tester les hypothèses</li>
            <li>
              Décrire, à partir d'une observation, les différentes parties de la
              graine
            </li>
            <li>Réaliser un dessin d'observation de la graine</li>
            <li>
              Décrire, à partir d'une observation, les étapes successives de la
              germination
            </li>
            <li>
              Formuler des hypothèses sur le rôle des différentes parties de la
              graine
            </li>
            <li>
              Concevoir un protocole expérimental pour tester les hypothèses
            </li>
            <li>Réaliser des expériences pour tester les hypothèses</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Associe le numéro de chaque mot de la colonne A à la lettre
                correspondant à sa définition de la colonne B. Exemple : 6-f
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-4xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Colonne A
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Colonne B
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  1. Germination
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  a- multiplication d'un végétal par une tige enterrée.
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  2. Bouture
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  b- petite plante contenue dans la graine.
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  3. Cotylédon
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  c- passage de la graine à la jeune plante.
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  4. Marcottage
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  d- morceau de plante coupé et replanté qui donne une nouvelle
                  plante
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700">
                  5. Germe
                </div>
                <div className="p-3 text-slate-600">
                  e- masse contenant des réserves nutritives pour le germe
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <ul className="space-y-4 list-none text-slate-600 ml-2">
                <li>
                  <span className="font-bold mr-2">A.</span>Définis les mots
                  suivants : bouturage, embryon, cotylédon, marcottage,
                  germination.
                </li>
                <li>
                  <span className="font-bold mr-2">B.</span>Voici quatre
                  affirmations. Recopie celles qui sont justes. Corrige celles
                  qui sont fausses.
                  <ul className="space-y-3 list-none ml-6 mt-2">
                    <li>
                      <span className="font-medium mr-2">a.</span>Les graines
                      arrosées avec un excès d'eau germent.
                    </li>
                    <li>
                      <span className="font-medium mr-2">b.</span>Lors de la
                      germination, le germe se nourrit à partir de réserves
                      nutritives contenues dans les cotylédons.
                    </li>
                    <li>
                      <span className="font-medium mr-2">c.</span>Seule la
                      germination de la graine permet d'obtenir une nouvelle
                      plante.
                    </li>
                    <li>
                      <span className="font-medium mr-2">d.</span>Les cotylédons
                      arrosés peuvent germer
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 9 : Le paludisme": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs Spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Recenser les manifestations du paludisme à partir de discussion
              d'élèves
            </li>
            <li>
              Faire une synthèse des manifestations du paludisme issues de la
              discussion.
            </li>
            <li>
              Identifier l'agent pathogène à partir de l'observation d'une lame
              mince d'une goutte épaisse et/ou d'une photo
            </li>
            <li>
              Découvrir le mode de transmission de l'agent pathogène à partir
              d'un texte
            </li>
            <li>
              Schématiser le cycle de développement du moustique à partir des
              stades présentés dans le désordre
            </li>
            <li>
              Proposer, à partir du cycle de développement, quelques moyens de
              prévention contre le paludisme.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <ul className="space-y-4 list-none text-slate-600 ml-2">
                <li>
                  <span className="font-bold mr-2">A.</span>Définis les mots ou
                  groupes de mots suivants : agent vecteur, agent pathogène,
                  larve, parasite, symptôme.
                </li>
                <li>
                  <span className="font-bold mr-2">B.</span>Recopie la bonne
                  réponse
                  <br />
                  <span className="inline-block mt-2">
                    L'agent vecteur du paludisme est :
                  </span>
                  <ul className="space-y-2 list-disc list-inside ml-6 mt-2">
                    <li>le plasmodium</li>
                    <li>le vibrion</li>
                    <li>l'anophèle femelle</li>
                    <li>les microbes</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>Cite les symptômes du paludisme</li>
                <li>Quel est l'agent pathogène du paludisme</li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Compétences méthodologiques - Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2 max-w-4xl text-justify bg-slate-50 p-4 rounded-xl border border-slate-100">
                Un matin Sougou, le gardien du CEM, fut très lent à se lever du
                lit pour ouvrir les salles de classe. Il éprouvait des douleurs
                au niveau des reins et de la tête. Il s'assit devant le seuil de
                la case, la tête entre les mains et le regard perdu devant la
                cour de l'école. Il fit un effort pour sortir, puis retourna
                dans la case et regagna le lit. Là une fièvre brusque et intense
                l'envahit. Il avait froid et ses dents claquaient .Il fit un
                suprême effort pour se lever et sortir. Là un vomissement
                accompagné de frissons se déclencha. C'est ainsi que le
                principal le conduisit à l'hôpital et le médecin confirma que
                Sougou a le paludisme.
              </p>
              <p className="text-slate-700 font-medium ml-2">
                Relève dans le texte ci-dessus les mots ou les expressions qui
                correspondent aux manifestations du paludisme.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 10 : L’ascaridiase": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Recenser les manifestations de l'ascaridiase à partir de
              discussion d'élèves
            </li>
            <li>
              Faire une synthèse des manifestations de l'ascaridiase issue de la
              discussion.
            </li>
            <li>Identifier l'ascaris à partir du réel ou de photos</li>
            <li>
              Identifier les œufs de l'ascaris à partir de l'observation d'une
              lame mince et/ou d'une photo
            </li>
            <li>
              Découvrir le mode de transmission de l'agent pathogène à partir
              d'un texte
            </li>
            <li>
              Schématiser le cycle de développement de l'ascaris à partir des
              stades présentés dans le désordre
            </li>
            <li>
              Proposer, à partir du cycle de développement, quelques moyens de
              prévention contre l'ascaridiase.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Définis les mots ou groupe de mots suivants :
              </p>
              <p className="text-slate-700 font-medium ml-2 bg-slate-50 p-4 rounded-xl inline-block border border-slate-100">
                Ascaris – infestation – cycle de développement – parasite -
                symptôme
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Recopie le numéro de chacune de ces affirmations puis écris V,
                si elle est juste ou F si elle est fausse. Exemple : 5-V
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>L'ascaris est un ver de terre</li>
                <li>Les œufs d'ascaris éclosent dans l'intestin de l'homme</li>
                <li>L'ascaridiose est une maladie du péril fécal</li>
                <li>
                  Le péril fécal est un groupe de maladies transmises par les
                  excréments, les vomissements ou par les urines
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 3
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Associe chaque chiffre d'un mot ou groupe de mots de la colonne
                A à la lettre de la colonne B correspondant à sa définition.
                Exemple : 6-f
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-4xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Colonne A
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Colonne B
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  1. infestation
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  a- Infestation par les ascaris
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  2. ascaris
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  b- Ver intestinal rond spécifique à l'homme
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  3. Hôte intermédiaire
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  c- Pénétration dans l'organisme de parasites
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  4. embryons
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  d- Animal par qui passe nécessairement le parasite avant
                  d'infester l'homme
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700">
                  5. Ascaridiose
                </div>
                <div className="p-3 text-slate-600">
                  e- Œuf au début de son développement
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 11 : Le choléra": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Recenser les manifestations du choléra à partir de discussion
              d'élèves
            </li>
            <li>
              Faire une synthèse des manifestations du choléra issues de la
              discussion.
            </li>
            <li>
              Identifier l'agent pathogène du choléra à partir de l'observation
              de photo
            </li>
            <li>
              Découvrir le mode de transmission de l'agent pathogène à partir
              d'un texte
            </li>
            <li>Proposer des moyens de prévention contre le choléra.</li>
            <li>
              Présenter un sketch (jeu de rôles) de 5 à 10 mn sur la prévention
              du choléra.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                A. Recopie la grille ci-dessous
                <br />
                B. En utilisant les définitions numérotées ci-dessous remplis
                cette grille en mettant une lettre par case
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>Insectes pouvant transmettre le choléra.</li>
                <li>
                  On peut l'utiliser comme moyen préventif contre le choléra
                </li>
                <li>
                  Liquides qui peuvent transmettre le choléra en cas de
                  pollution.
                </li>
                <li>Microbes responsables du choléra.</li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Recopie le texte et complète-le texte avec les mots suivants :
                choléra ; diarrhée, vomissements, vibrion ; bacille cholérique.
              </p>
              <p className="text-slate-700 font-medium ml-2 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-loose">
                Le{" "}
                <span className="inline-block w-40 border-b-2 border-slate-300"></span>{" "}
                est une maladie qui se manifeste par de la{" "}
                <span className="inline-block w-40 border-b-2 border-slate-300"></span>{" "}
                et des{" "}
                <span className="inline-block w-40 border-b-2 border-slate-300"></span>
                . C'est une maladie causée par un{" "}
                <span className="inline-block w-40 border-b-2 border-slate-300"></span>{" "}
                en forme de virgule, d'où son nom de{" "}
                <span className="inline-block w-40 border-b-2 border-slate-300"></span>
                .
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 3
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Associe le numéro de chaque mot ou groupe de mots de la colonne
                A à la lettre qui correspond à sa définition dans la colonne B.
                Exemple : 5-e
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-4xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Colonne A
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Colonne B
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  1-Vaccin
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  a- maladie qui peut se manifester par une diarrhée
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  2-Contamination
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  b- agent responsable du choléra
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  3-Choléra
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  c- mode de transmission d'une maladie
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700">
                  4-Vibrion
                </div>
                <div className="p-3 text-slate-600">
                  d- procure une immunité de courte durée
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 12 : L'hygiène de l'eau": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>Différencier une eau potable d'une eau non potable</li>
            <li>Indiquer les conditions de potabilité de l'eau</li>
            <li>Identifier quelques modes de pollution de l'eau</li>
            <li>Découvrir des techniques de traitement de l'eau</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Définis les mots ou d'expressions suivants :
              </p>
              <p className="text-slate-700 font-medium ml-2 bg-slate-50 p-4 rounded-xl inline-block border border-slate-100">
                Eau potable, Eau distillée, agent microbien, polluant de l'eau,
                epuration des eaux, filtration de l'eau, décantation de l'eau,
                désinfection de l'eau.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Réponds aux questions suivantes :
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>Rappelle trois (03) caractéristiques d'une eau potable</li>
                <li>Indique trois (03) causes de la pollution de l'eau</li>
                <li>
                  Cite trois étapes (03) de traitement de l'eau pour la rendre
                  potable.
                </li>
                <li>
                  On peut contracter des maladies en buvant de l'eau. Ces
                  maladies sont appelées des maladies d'origine hydrique (ou
                  transmise par l'eau). Cite deux (02) exemples de maladie
                  d'origine hydrique.
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 3
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Associe la cause numérotée de 1 à 4 à sa conséquence de A à D.
                (Exemple 5 - F)
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-4xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Cause
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Conséquence
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  1. Infiltration des engrais et des pesticides dans les nappes
                  phréatiques
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  A. Choléra
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  2. Déversement en mer du pétrole par un bateau ayant fait
                  naufrage
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  B. Pollution atmosphérique ou de l'air
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  3. Rupture de canalisation des eaux usées à côté de la
                  conduite d'eau de la SDE
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  C. Mort des animaux et végétaux marin
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700">
                  4. Fumée des navires et des usines de traitement des eaux
                </div>
                <div className="p-3 text-slate-600">
                  D. Pollution de nappes d'eau souterraine
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 13 : L'hygiène de l'alimentation": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Distinguer des aliments avariés des aliments sains à partir de
              critères physiques et à partir de documents
            </li>
            <li>
              Montrer l'intérêt du respect des normes d'étiquetage des aliments
            </li>
            <li>Identifier des modes de contamination des aliments</li>
            <li>
              Identifier les maladies (infections et intoxications) issues de la
              consommation d'aliments contaminés ou avariés
            </li>
            <li>Décrire quelques de techniques de conservation des aliments</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <ul className="space-y-4 list-none text-slate-600 ml-2">
                <li>
                  <span className="font-bold mr-2">A.</span>Définis les mots ou
                  d'expressions suivants :<br />
                  <span className="mt-2 inline-block bg-slate-50 p-4 rounded-xl border border-slate-100 font-medium text-slate-700">
                    Hygiène, aliments sains, intoxication alimentaire, aliments
                    avariés et date de péremption.
                  </span>
                </li>
                <li>
                  <span className="font-bold mr-2">B.</span>Réponds aux
                  questions suivantes :
                  <ol className="list-decimal list-inside ml-6 mt-2 space-y-2">
                    <li>
                      Cite trois caractéristiques d'un produit alimentaire sain
                    </li>
                    <li>
                      Quelles sont les conséquences d'une mauvaise hygiène
                      alimentaire sur la santé.
                    </li>
                    <li>
                      Rappelle cinq (05) procédés de conservations des aliments
                    </li>
                  </ol>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Réponds par VRAI ou FAUX puis corrige les affirmations fausses.
              </p>
              <ol className="space-y-3 list-decimal list-inside text-slate-600 ml-2">
                <li>
                  Les denrées préemballées n'ont pas de date limite de
                  consommation (DLC).
                </li>
                <li>
                  L'odeur, la saveur ou l'aspect constituent des critères de la
                  qualité d'un aliment
                </li>
                <li>
                  La date limite de consommation peut être dépassée en cas de
                  doute
                </li>
                <li>
                  Une infection alimentaire est causée par un aliment avarié.
                </li>
                <li>
                  Une intoxication alimentaire est causée par des microbes
                  apportés par un aliment.
                </li>
                <li>
                  La prévention des maladies liées à l'alimentation s'effectue
                  par des contrôles de qualité, en conservant les aliments à
                  l'air libre et en évitant toute rupture de la chaine du froid.
                </li>
              </ol>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 3
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Associe la technique de conservation numérotée de 1 à 4 à
                l'agent responsable de l'altération sur lequel elle agit, de M à
                R. (Exemple 5 - F)
              </p>
              <div className="mt-5 grid grid-cols-2 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-4xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Technique
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Mécanisme
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  1. Séchage
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  M : Action de substances contenues dans la fumée
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  2. Salage
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  N : Élimination de l'eau
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  3. Fumage
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  O : Augmentation de la température afin de détruire le
                  microorganisme
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700">
                  4. Pasteurisation
                </div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  P : Maintient de la température de 0° à 4°
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700"></div>
                <div className="p-3 border-b border-slate-200 text-slate-600">
                  Q : L'utilisation de grande quantité de sels empêche le
                  développement des microbes
                </div>

                <div className="p-3 border-r border-slate-200 text-slate-700"></div>
                <div className="p-3 text-slate-600">
                  R : Action du vent chaud sur l'eau contenue dans les aliments
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Leçon 12 : Les éléments du paysage et la diversité des paysages": (
      <div className="space-y-6">
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-3">
            Objectifs spécifiques
          </h3>
          <ul className="list-disc list-inside space-y-2 text-emerald-700 ml-2">
            <li>
              Identifier les différents éléments constitutifs d'un paysage
              local.
            </li>
            <li>
              Classer les éléments d'un paysage (composantes biologiques,
              physiques et anthropiques).
            </li>
            <li>
              Découvrir la diversité des paysages de la localité et leurs
              caractéristiques.
            </li>
            <li>Réaliser un croquis simple de paysage.</li>
            <li>
              S'exprimer à l'écrit et à l'oral sur l'évolution des paysages
              locaux.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Maitrise des connaissances
          </h3>

          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Définir les mots ou expressions suivants :
              </p>
              <p className="text-slate-700 font-medium ml-2 bg-slate-50 p-4 rounded-xl inline-block border border-slate-100">
                Paysage – Composante biologique – Composante physique – Action
                anthropique – Croquis
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 2
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Classer les éléments du paysage suivants dans le tableau :
              </p>
              <p className="text-slate-700 font-medium ml-2 mb-4">
                Une route goudronnée – Un fleuve – Des baobabs – Des oiseaux –
                Un rocher – Une colline – Une école – Des herbes
              </p>
              <div className="mt-5 grid grid-cols-3 gap-0 border border-slate-200 rounded-xl overflow-hidden max-w-4xl">
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Composantes biologiques
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-r border-slate-200 text-center text-slate-700">
                  Composantes physiques
                </div>
                <div className="bg-slate-50 font-bold p-3 border-b border-slate-200 text-center text-slate-700">
                  Composantes anthropiques
                </div>

                <div className="p-3 border-b border-r border-slate-200 text-slate-700 h-16"></div>
                <div className="p-3 border-b border-r border-slate-200 text-slate-600 h-16"></div>
                <div className="p-3 border-b border-slate-200 text-slate-600 h-16"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "L'alphabet phonétique international": (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">
            I/ Phone, phonème, phonétique :
          </h3>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Dans une langue les mots s'écrivent et se prononcent. La
            prononciation que l'on a d'un mot est la façon de l'articuler. Elle
            est écrite au moyen de lettres comme celles de l'alphabet phonétique
            international qui sont utilisées pour la transcription phonétique
            des sons du langage parlé. Ces sons du langage parlé sont appelés{" "}
            <strong className="text-slate-800">« phones »</strong> et les
            lettres utilisées pour les transcrire sont appelées{" "}
            <strong className="text-slate-800">« phonèmes »</strong>.
          </p>
          <p className="text-slate-600 leading-relaxed">
            La linguistique est la science qui étudie le langage et les langues,
            la phonétique (mot qui vient du grec « phônê » qui signifie la «
            voix », le « son ») est une branche de la linguistique qui étudie
            les sons utilisés dans le langage parlé. En phonétique, les phonèmes
            sont représentés entre crochets carrés.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">
            II/ Les phonèmes du français :
          </h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Le tableau qui suit est un sous-ensemble de l'API ; il présente les
            37 phonèmes du français accompagnés d'exemples de mots écrits.
          </p>

          <h4 className="font-bold text-slate-800 mb-4 text-lg">
            Les voyelles :
          </h4>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-indigo-50 font-bold p-3 border-b border-indigo-100 text-center text-indigo-900">
                12 voyelles orales
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 bg-white text-sm">
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  a
                </div>
                <div className="p-3 text-slate-600">patte, papa</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  ɑ
                </div>
                <div className="p-3 text-slate-600">pâte, tas</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  ə
                </div>
                <div className="p-3 text-slate-600">fenêtre</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  ø
                </div>
                <div className="p-3 text-slate-600">jeu, feu</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  œ
                </div>
                <div className="p-3 text-slate-600">fleur</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  e
                </div>
                <div className="p-3 text-slate-600">été, nez</div>
              </div>
            </div>
            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm h-fit">
              <div className="bg-rose-50 font-bold p-3 border-b border-rose-100 text-center text-rose-900">
                4 voyelles nasales
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 bg-white text-sm">
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  ɑ̃
                </div>
                <div className="p-3 text-slate-600">rang, avant</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  ɛ̃
                </div>
                <div className="p-3 text-slate-600">rein, brin, pain</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  ɔ̃
                </div>
                <div className="p-3 text-slate-600">bon, ton</div>
                <div className="p-3 text-center font-mono font-medium text-slate-800">
                  œ̃
                </div>
                <div className="p-3 text-slate-600">brun, un</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    "Le schéma de la communication": (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Objectifs de la leçon
          </h3>
          <ul className="list-disc list-inside space-y-2 text-slate-700 ml-2">
            <li>Définir la communication et identifier ses composantes.</li>
            <li>
              Reconnaître l'émetteur, le récepteur, le message, le canal, et le
              code dans une situation de communication.
            </li>
            <li>
              Identifier les facteurs qui peuvent perturber la communication
              (bruits).
            </li>
          </ul>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
          <h3 className="text-xl font-bold text-blue-800 mb-4">
            I. Qu'est-ce que communiquer ?
          </h3>
          <p className="text-blue-900 leading-relaxed">
            Communiquer, c'est transmettre une information (un message) d'une
            personne (ou une machine) à une autre. Toute situation de
            communication implique la présence de plusieurs éléments
            indispensables.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            II. Les éléments du schéma de la communication
          </h3>

          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="font-bold text-slate-800 md:w-1/4">
                1. L'émetteur (Destinateur)
              </div>
              <div className="text-slate-600 md:w-3/4">
                C'est celui qui produit et transmet le message. (Celui qui
                parle, qui écrit...)
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="font-bold text-slate-800 md:w-1/4">
                2. Le récepteur (Destinataire)
              </div>
              <div className="text-slate-600 md:w-3/4">
                C'est celui qui reçoit le message et le décode. (Celui qui
                écoute, qui lit...)
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="font-bold text-slate-800 md:w-1/4">
                3. Le message
              </div>
              <div className="text-slate-600 md:w-3/4">
                C'est l'information transmise de l'émetteur au récepteur.
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="font-bold text-slate-800 md:w-1/4">
                4. Le référent (Contexte)
              </div>
              <div className="text-slate-600 md:w-3/4">
                C'est le sujet du message, ce dont on parle (la situation, le
                contexte).
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="font-bold text-slate-800 md:w-1/4">
                5. Le canal (Contact)
              </div>
              <div className="text-slate-600 md:w-3/4">
                C'est le moyen physique ou matériel par lequel le message est
                transmis (l'air pour la voix, le papier, le téléphone,
                l'écran...).
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="font-bold text-slate-800 md:w-1/4">
                6. Le code
              </div>
              <div className="text-slate-600 md:w-3/4">
                C'est le système de signes utilisé pour transmettre le message
                (la langue française, des gestes, des panneaux de
                signalisation...). Il doit être commun à l'émetteur et au
                récepteur pour qu'ils se comprennent.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            Exercices d'application
          </h3>

          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                Exercice 1
              </h4>
              <p className="text-slate-600 mb-4 ml-2">
                Dans la situation suivante, identifie les 6 éléments de la
                communication :
              </p>
              <p className="text-slate-700 italic ml-2 mb-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                « Lors du cours de Français, le professeur demande à Fatou de
                lire le texte situé à la page 15 de son livre. »
              </p>
              <ul className="space-y-2 list-none text-slate-600 ml-2">
                <li>
                  <strong className="text-slate-800">Émetteur :</strong>{" "}
                  .....................
                </li>
                <li>
                  <strong className="text-slate-800">Récepteur :</strong>{" "}
                  .....................
                </li>
                <li>
                  <strong className="text-slate-800">Message :</strong>{" "}
                  .....................
                </li>
                <li>
                  <strong className="text-slate-800">Référent :</strong>{" "}
                  .....................
                </li>
                <li>
                  <strong className="text-slate-800">Code :</strong>{" "}
                  .....................
                </li>
                <li>
                  <strong className="text-slate-800">Canal :</strong>{" "}
                  .....................
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
    "Types et formes de phrases": (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            I. Les types de phrases
          </h3>
          <p className="text-slate-600 mb-4">
            Il existe 4 types de phrases. Une phrase appartient{" "}
            <strong>obligatoirement</strong> à un et un seul de ces types :
          </p>

          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                1. La phrase déclarative
              </h4>
              <p className="text-slate-600 mb-2">
                Elle sert à donner une information, raconter un événement ou
                exprimer une opinion. Elle se termine par un point simple (.).
              </p>
              <p className="text-emerald-700 italic">
                Ex: Nous allons au marché.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                2. La phrase interrogative
              </h4>
              <p className="text-slate-600 mb-2">
                Elle sert à poser une question. Elle se termine par un point
                d'interrogation (?). Elle peut être totale (réponse par oui ou
                non) ou partielle.
              </p>
              <p className="text-emerald-700 italic">
                Ex: Où vas-tu ? Viendras-tu demain ?
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                3. La phrase injonctive (ou impérative)
              </h4>
              <p className="text-slate-600 mb-2">
                Elle sert à donner un ordre, un conseil, ou une interdiction. Le
                verbe est souvent à l'impératif. Elle se termine par un point
                (.) ou un point d'exclamation (!).
              </p>
              <p className="text-emerald-700 italic">
                Ex: Fais tes devoirs. Interdiction de fumer !
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                4. La phrase exclamative
              </h4>
              <p className="text-slate-600 mb-2">
                Elle sert à exprimer un sentiment fort (joie, surprise,
                colère...). Elle se termine toujours par un point d'exclamation
                (!).
              </p>
              <p className="text-emerald-700 italic">Ex: Quel beau temps !</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">
            II. Les formes de phrases
          </h3>
          <p className="text-slate-600 mb-4">
            Les formes de phrases s'ajoutent aux types. Une phrase est toujours
            à la forme affirmative ou négative, et peut prendre d'autres formes
            :
          </p>

          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                1. La forme affirmative et négative
              </h4>
              <p className="text-slate-600 mb-2">
                Toute phrase est soit affirmative ("oui"), soit négative ("non",
                avec "ne...pas", "ne...jamais").
              </p>
              <p className="text-emerald-700 italic">
                Ex: Il mange. (Affirmative) / Il ne mange pas. (Négative)
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                2. La forme passive
              </h4>
              <p className="text-slate-600 mb-2">
                Le sujet subit l'action au lieu de la faire.
              </p>
              <p className="text-emerald-700 italic">
                Ex: La souris est mangée par le chat. (Passive) au lieu de Le
                chat mange la souris (Active).
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">
                3. La forme emphatique
              </h4>
              <p className="text-slate-600 mb-2">
                Elle met en valeur une partie de la phrase (avec "c'est... qui",
                ou par déplacement).
              </p>
              <p className="text-emerald-700 italic">
                Ex: C'est le chat qui a bu le lait. Ce lait, le chat l'a bu.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 min-h-screen bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center p-4 z-50 text-white"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            className="text-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            >
              <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/30">
                <GraduationCap
                  size={48}
                  className="text-white drop-shadow-md"
                />
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/90">
                  Kay Diangue
                </span>
              </h1>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 inline-block"
              >
                <p className="text-lg sm:text-xl font-medium text-emerald-50 italic">
                  « Viens apprendre »
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="h-screen overflow-hidden bg-slate-50 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 selection:bg-emerald-100 dark:selection:bg-emerald-900"
        >
          {/* Header */}
          <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 transition-colors">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setSelectedClass(null);
                  setSelectedSerie(null);
                  setSelectedSubject(null);
                }}
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white">
                  <GraduationCap size={20} />
                </div>
                <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Kay Diangue
                </span>
              </div>
              <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors pointer-events-auto"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? (
                    <Sun size={20} className="text-amber-400" />
                  ) : (
                    <Moon size={20} className="text-slate-600" />
                  )}
                </button>
                <a
                  href="#"
                  className="hidden sm:block hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Accueil
                </a>
                <a
                  href="#"
                  className="hidden sm:block hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Programmes
                </a>
                <a
                  href="#"
                  className="hidden sm:block hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Ressources
                </a>
                <button className="hidden sm:block px-4 py-2 bg-slate-900 dark:bg-emerald-600 text-white rounded-full hover:bg-slate-800 dark:hover:bg-emerald-700 transition-colors">
                  Se connecter
                </button>
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main
            className={`mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-10 h-[calc(100vh-4rem)] overflow-y-auto flex flex-col w-full transition-all duration-300 ${selectedLesson ? "max-w-7xl" : "max-w-5xl"}`}
          >
            <AnimatePresence mode="wait">
              {!selectedClass ? (
                <motion.div
                  key="main-menu"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full mx-auto flex-1 flex flex-col justify-center"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto w-full">
                    {/* Section Collège */}
                    <section className="flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400 rounded-xl flex items-center justify-center">
                          <BookOpen size={20} className="sm:hidden" />
                          <BookOpen size={24} className="hidden sm:block" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          Collège
                        </h2>
                      </div>
                      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-2 grid grid-cols-2 gap-2 sm:gap-3 flex-1 transition-colors">
                        {collegeClasses.map((cls, idx) => (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            key={cls.id}
                            onClick={() => handleClassClick(cls)}
                            className="bg-slate-50 hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800/50 dark:hover:bg-slate-700 dark:active:bg-slate-600 border border-slate-100 hover:border-emerald-200 dark:border-slate-700/50 dark:hover:border-emerald-500/50 rounded-xl p-3 sm:p-4 cursor-pointer transition-all flex flex-col items-center justify-center text-center group"
                          >
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors mb-1">
                              {cls.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-tight">
                              {cls.desc}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </section>

                    {/* Section Lycée */}
                    <section className="flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400 rounded-xl flex items-center justify-center">
                          <GraduationCap size={20} className="sm:hidden" />
                          <GraduationCap
                            size={24}
                            className="hidden sm:block"
                          />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          Lycée
                        </h2>
                      </div>
                      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-2 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 flex-1 transition-colors">
                        {lyceeClasses.map((cls, idx) => (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 + 0.2 }}
                            key={cls.id}
                            onClick={() => handleClassClick(cls)}
                            className="bg-slate-50 hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800/50 dark:hover:bg-slate-700 dark:active:bg-slate-600 border border-slate-100 hover:border-emerald-200 dark:border-slate-700/50 dark:hover:border-emerald-500/50 rounded-xl p-3 sm:p-4 cursor-pointer transition-all flex flex-col items-center justify-center text-center group"
                          >
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors mb-1">
                              {cls.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-tight">
                              {cls.desc}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </section>
                  </div>
                </motion.div>
              ) : selectedClass.hasSeries && !selectedSerie ? (
                <motion.div
                  key="series-selection"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="max-w-3xl mx-auto"
                >
                  <button
                    onClick={() => setSelectedClass(null)}
                    className="flex items-center gap-2 text-emerald-600 hover:text-emerald-800 mb-6 font-medium transition-colors text-sm bg-emerald-50 px-4 py-2 rounded-lg inline-flex"
                  >
                    <ArrowLeft size={16} />
                    Retour au choix des classes
                  </button>

                  <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      Choisissez votre série
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                      Vous avez sélectionné la classe de{" "}
                      <strong>{selectedClass.name}</strong>. Quelle est votre
                      série ?
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {seriesList.map((serie, idx) => {
                        const Icon = serie.icon;
                        return (
                          <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            key={serie.id}
                            onClick={() => handleSeriesClick(serie)}
                            className={`flex flex-col p-5 rounded-2xl border transition-all text-left group hover:shadow-md ${serie.color.replace("text-", "hover:border-").split(" ")[2]} ${serie.color.includes("blue") ? "hover:border-blue-400 dark:hover:border-blue-500" : serie.color.includes("purple") ? "hover:border-purple-400 dark:hover:border-purple-500" : serie.color.includes("emerald") ? "hover:border-emerald-400 dark:hover:border-emerald-500" : "hover:border-amber-400 dark:hover:border-amber-500"} dark:border-slate-700 dark:bg-slate-800/80`}
                          >
                            <div>
                              <h4
                                className={`font-bold mb-1 flex items-center gap-2 ${serie.color.split(" ").find((c) => c.startsWith("text-"))}`}
                              >
                                <Icon size={20} className="shrink-0" />
                                <span className="text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white">
                                  {serie.name}
                                </span>
                              </h4>
                              <p className="text-sm text-slate-500 dark:text-slate-400">
                                {serie.letters}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : !selectedSubject ? (
                <motion.div
                  key="subject-selection"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="max-w-4xl mx-auto"
                >
                  <button
                    onClick={() => {
                      if (selectedClass.hasSeries) setSelectedSerie(null);
                      else setSelectedClass(null);
                    }}
                    className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 mb-6 font-medium transition-colors text-sm bg-emerald-50 dark:bg-emerald-900/30 px-4 py-2 rounded-lg inline-flex"
                  >
                    <ArrowLeft size={16} />
                    Retour
                  </button>

                  <div className="mb-10 text-center sm:text-left">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      Matières de la classe {selectedClass.name}
                    </h2>
                    <p className="text-lg text-slate-500 dark:text-slate-400">
                      Choisissez une matière pour voir le programme.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {subjects.map((subject, idx) => {
                      const Icon = subject.icon;
                      return (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          key={subject.id}
                          onClick={() => handleSubjectClick(subject)}
                          className={`bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 cursor-pointer transition-all flex flex-col items-center justify-center text-center group hover:shadow-md ${subject.hoverBorder} dark:hover:border-slate-600`}
                        >
                          <div
                            className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${subject.color} dark:bg-opacity-10`}
                          >
                            <Icon size={32} />
                          </div>
                          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg group-hover:text-slate-900 dark:group-hover:text-white">
                            {subject.name}
                          </h3>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : !selectedLesson ? (
                <motion.div
                  key="program-view"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="max-w-4xl mx-auto"
                >
                  <button
                    onClick={() => setSelectedSubject(null)}
                    className="flex items-center gap-2 text-emerald-600 hover:text-emerald-800 mb-6 font-medium transition-colors text-sm bg-emerald-50 px-4 py-2 rounded-lg inline-flex"
                  >
                    <ArrowLeft size={16} />
                    Retour aux matières
                  </button>

                  <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                    <div className="bg-emerald-600 dark:bg-emerald-700 p-8 text-white">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-white/20 dark:bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                          {(() => {
                            const Icon = selectedSubject.icon;
                            return <Icon size={32} className="text-white" />;
                          })()}
                        </div>
                        <div>
                          <h2 className="text-3xl font-extrabold tracking-tight">
                            {selectedSubject.name}
                          </h2>
                          <p className="text-emerald-100 text-lg">
                            Programme Officiel - {selectedClass.name}{" "}
                            {selectedSerie ? `- ${selectedSerie.name}` : ""}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-8">
                      {currentProgram.length > 0 ? (
                        <div className="space-y-12">
                          {currentProgram.map((part, pIdx) => (
                            <div key={pIdx}>
                              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-4">
                                <Layers
                                  className="text-emerald-500"
                                  size={24}
                                />
                                {part.part}
                              </h3>
                              <div className="space-y-8">
                                {part.themes.map((theme, tIdx) => (
                                  <div
                                    key={tIdx}
                                    className="bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700"
                                  >
                                    <h4 className="text-lg font-bold text-emerald-700 dark:text-emerald-400 mb-4">
                                      {theme.title}
                                    </h4>
                                    <ul className="space-y-3">
                                      {theme.lessons.map((lesson, lIdx) => (
                                        <li
                                          key={lIdx}
                                          onClick={() =>
                                            setSelectedLesson(lesson)
                                          }
                                          className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-emerald-500 transition-colors cursor-pointer group"
                                        >
                                          <div className="mt-0.5 text-slate-400 group-hover:text-emerald-500 transition-colors">
                                            <FileText size={18} />
                                          </div>
                                          <span className="text-slate-700 dark:text-slate-200 font-medium group-hover:text-slate-900 dark:group-hover:text-white">
                                            {lesson}
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-16">
                          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 dark:text-slate-500">
                            <BookMarked size={32} />
                          </div>
                          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                            Programme non disponible
                          </h3>
                          <p className="text-slate-500 dark:text-slate-400">
                            Le programme pour cette matière n'est pas encore
                            disponible sur l'application.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="lesson-view"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="max-w-4xl mx-auto"
                >
                  <button
                    onClick={() => setSelectedLesson(null)}
                    className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 mb-6 font-medium transition-colors text-sm bg-emerald-50 dark:bg-emerald-900/30 px-4 py-2 rounded-lg inline-flex"
                  >
                    <ArrowLeft size={16} />
                    Retour au programme
                  </button>

                  <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                    <div className="bg-emerald-600 dark:bg-emerald-700 p-8 text-white">
                      <h2 className="text-3xl font-extrabold tracking-tight mb-2">
                        {selectedLesson}
                      </h2>
                      <p className="text-emerald-100 text-lg">
                        {selectedSubject?.name} - {selectedClass.name}{" "}
                        {selectedSerie ? `- ${selectedSerie.name}` : ""}
                      </p>
                    </div>

                    <div className="p-8 lesson-container">
                      {lessonContent[selectedLesson] || (
                        <div className="text-center py-20 px-4">
                          <div className="w-24 h-24 bg-slate-50 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100 dark:border-slate-600 shadow-inner">
                            <FileText size={40} className="text-slate-400" />
                          </div>
                          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                            Contenu en cours de numérisation
                          </h3>
                          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8 text-lg">
                            Le contenu détaillé de cette leçon et ses exercices
                            sont en cours d'intégration à partir des fascicules
                            officiels ADEM-Dakar.
                          </p>
                          <button className="bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-emerald-700 transition-colors shadow-sm hover:shadow active:scale-95">
                            Être notifié de la disponibilité
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

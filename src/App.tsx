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
  TreePine,
  Bug,
  Bird,
  Snail,
  Worm,
  Rabbit,
  Dog,
  Turtle,
  Wind,
  Droplets,
  X,
} from "lucide-react";
import Fuse from "fuse.js";
import { svt6eLessonsContent } from "./data/svt6e";
import { svt6eLessonsContentPart2 } from "./data/svt6e_part2";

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
          "Leçon 2 : La classification des êtres vivants",
          "Leçon 3 : Les relations alimentaires dans l'environnement",
        ],
      },
      {
        title: "THÈME 2 : FONCTIONS DES ÊTRES VIVANTS",
        lessons: [
          "Leçon 4 : La production de matière et les besoins des végétaux",
          "Leçon 5 : L'amélioration de la production végétale et animale",
          "Leçon 6 : Les fonctions de relation et le déplacement des animaux",
          "Leçon 9 : L'alimentation de l'Homme et les besoins en énergie",
          "Leçon 10 : La digestion chez l'Homme",
        ],
      },
      {
        title: "THÈME 3 : REPRODUCTION ET ÉCHELLES D'OBSERVATION",
        lessons: [
          "Leçon 7 : Introduction aux notions de cellules et division cellulaire",
          "Leçon 8 : Comment obtenir une nouvelle plante ? La Reproduction et la Multiplication végétative",
          "Leçon 14 : Comment Obtenir Une Nouvelle Plante Par De Semer Un De La Reproduction De Graine",
        ],
      },
      {
        title: "THÈME 4 : SANTÉ ET AGRESSIONS",
        lessons: [
          "Leçon 12 : Santé Publique : La Maladie Vectorielle Endémique du Paludisme Africaine",
          "Leçon 13 : Pathologie Parasitose Ver : Une Ascaridiase Intestinales d’hygiènes Hydriques Fécaux",
          "Leçon 11 : Le Fléau Diarrhéique du Péril Fécal - Le Choléra",
        ],
      },
    ],
  },
  {
    part: "Deuxième Partie : SCIENCES DE LA TERRE",
    themes: [
      {
        title: "THÈME 5 : LES PAYSAGES ET L'AGRONOMIE",
        lessons: [
          "Leçon 15 : Le fonctionnement de notre Tube digestif chez l'Homme. Processus mécaniques et chimiques",
          "Leçon 16 : Les Pratiques Modernes : Le Sol et et L'Agriculture Naturelle d'Engrais (Le Compost)",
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

type SearchResultItem = {
  classObj: ClassItem;
  subjectObj: any;
  lessonName: string;
};

const allSearchItems: SearchResultItem[] = [];

// For SVT 6e
const svtSubject = subjects.find(s => s.id === "svt")!;
const frSubject = subjects.find(s => s.id === "fr")!;
const sixiemeClass = collegeClasses.find(c => c.id === "6e")!;

programSVT6e.forEach(part => {
  part.themes.forEach(theme => {
    theme.lessons.forEach(lesson => {
      allSearchItems.push({
        classObj: sixiemeClass,
        subjectObj: svtSubject,
        lessonName: lesson,
      });
    });
  });
});

programFR6e.forEach(part => {
  part.themes.forEach(theme => {
    theme.lessons.forEach(lesson => {
      allSearchItems.push({
        classObj: sixiemeClass,
        subjectObj: frSubject,
        lessonName: lesson,
      });
    });
  });
});

const fuse = new Fuse(allSearchItems, {
  keys: ["lessonName"],
  threshold: 0.4, // Allows for typos
  ignoreLocation: true,
});

export default function App() {
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const [selectedSerie, setSelectedSerie] = useState<any | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<any | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchResults = searchQuery
    ? fuse.search(searchQuery).map(r => r.item)
    : [];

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
    // SVT lessons are now imported at the end.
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
    ...svt6eLessonsContent,
    ...svt6eLessonsContentPart2,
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
              <nav className="flex items-center gap-2 sm:gap-4 text-sm font-medium text-slate-500 dark:text-slate-400 relative">
                <div className="relative flex items-center group">
                  <div className={`flex items-center transition-all duration-300 ease-in-out ${isSearchOpen ? 'w-48 sm:w-64 opacity-100' : 'w-0 opacity-0 pointer-events-none'}`}>
                    <Search size={16} className="absolute left-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Trouver une leçon..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-full py-1.5 pl-9 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${isSearchOpen ? 'opacity-100' : 'opacity-0'}`}
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="absolute right-2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <X size={14} />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => {
                       setIsSearchOpen(!isSearchOpen);
                       if (isSearchOpen) setSearchQuery("");
                    }}
                    className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors pointer-events-auto ${isSearchOpen ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 hidden sm:flex' : ''}`}
                    aria-label="Rechercher"
                  >
                    {!isSearchOpen && <Search size={20} />}
                  </button>
                  
                  {/* Search Results Dropdown */}
                  <AnimatePresence>
                    {isSearchOpen && searchQuery && searchResults.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-12 right-0 w-[calc(100vw-2rem)] sm:w-80 max-w-sm max-h-96 overflow-y-auto bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50 text-left -mr-4 sm:mr-0"
                      >
                        <div className="p-2">
                          <p className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Résultats ({searchResults.length})</p>
                          {searchResults.slice(0, 8).map((result, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setSelectedClass(result.classObj);
                                setSelectedSubject(result.subjectObj);
                                setSelectedLesson(result.lessonName);
                                setIsSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg flex flex-col gap-1 transition-colors"
                            >
                              <span className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{result.lessonName}</span>
                              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{result.classObj.name} • {result.subjectObj.name}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    {isSearchOpen && searchQuery && searchResults.length === 0 && (
                       <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-12 right-0 w-[calc(100vw-2rem)] sm:w-80 max-w-sm bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50 p-4 text-center -mr-4 sm:mr-0"
                      >
                        <p className="text-sm text-slate-500 dark:text-slate-400">Aucune leçon trouvée pour "{searchQuery}"</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors pointer-events-auto shrink-0"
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
                  className="w-full max-w-6xl mx-auto"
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

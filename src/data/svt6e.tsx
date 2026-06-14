import React from "react";
import { Leaf, BookOpen, Activity } from "lucide-react";

const lessonsData = [
  {
    title: "Leçon 1 : À la découverte de notre environnement",
    intro: "Cette leçon pose les jalons de l'observation scientifique. Elle permet de structurer la pensée de l'élève en distinguant méthodiquement ce qui appartient au vivant de ce qui relève du monde minéral et des réalisations humaines, tout en posant la notion vitale d'interdépendance.",
    sections: [
      {
        title: "I. La diversité des composantes de l'environnement",
        content: "Notre environnement direct regorge d'éléments variés qui peuvent être classés en grandes catégories ou entités distinctes. L'environnement correspond à tout ce qui nous entoure : les milieux de vie, les éléments naturels, les constructions humaines. Il est fondamental de comprendre qu'un environnement n'est jamais vide. Même un désert possède des composantes caractéristiques et uniques essentielles à l'équilibre planétaire. L'argument central ici repose sur la méthode d'observation. En observant méthodiquement, on distingue les manifestations de la vie des objets inertes. Par exemple, l'observation d'une cour d'école révèle non seulement des infrastructures (bâtiments, bancs) mais aussi une micro-biodiversité (insectes, plantes adventices, oiseaux de passage). L'environnement n'est pas un décor passif, c'est un théâtre d'interactions permanentes entre le vivant et le non-vivant."
      },
      {
        title: "II. Le vivant et le non-vivant : critères de distinction",
        content: "La biologie impose des critères précis pour affirmer qu'un élément est vivant. L'argument irréfutable de la vie repose sur les fonctions physiologiques élémentaires : la nutrition, la respiration, la reproduction et la croissance. Si un être rassemble ces caractéristiques, il est classé dans le monde vivant (la biocénose). Le non-vivant (le biotope) inclut les éléments minéraux (eau, air, roche) et les créations humaines (bâtiments). Par exemple, un caillou peut grossir par accumulation de cristaux, mais il ne se nourrit pas et ne se reproduit pas. C'est l'absence de métabolisme interne qui le disqualifie du domaine du vivant. Cette distinction permet de classer rigoureusement les millions de composants de notre planète."
      },
      {
        title: "III. Les relations invisibles mais vitales",
        content: "L'argument de l'interdépendance. Aucun organisme ne vit de manière totalement isolée. Le vivant dépend du non-vivant (les plantes ont besoin du sol, de l'eau, du soleil) et le vivant dépend du vivant (les animaux mangent des plantes ou d'autres animaux). Les exemples abondent : l'arbre fournit de l'ombre (microclimat) qui permet le développement de mousses ; ses racines retiennent la terre (non-vivant) empêchant l'érosion. Cette harmonie prouve que l'environnement est un système global et complexe. Toucher à une seule composante peut créer un effet domino dévastateur ou bénéfique."
      }
    ],
    exercises: [
      { q: "Quelles sont les grandes composantes de l'environnement ?", a: "Le vivant (animaux, végétaux, micro-organismes) et le non-vivant (roches, eau, air, objets fabriqués)." },
      { q: "Donnez les caractéristiques fondamentales du vivant.", a: "La nutrition, la respiration, la reproduction et la croissance (naissance/mort)." }
    ]
  },
  {
    title: "Leçon 2 : La classification des êtres vivants",
    intro: "La biodiversité actuelle et passée est immense. Pour s'y retrouver, les scientifiques ont créé un système de classification universel basé sur l'anatomie et les liens de parenté, prouvant que toutes les espèces dérivent d'ancêtres communs.",
    sections: [
      {
        title: "I. L'utilité biologique de la classification",
        content: "Classer est une démarche inhérente à l'esprit humain et indispensable en sciences. L'argument ici justifie la nomenclature scientifique : face à la biodiversité immense (plus de 8 millions d'espèces estimées), il est impératif de ranger. La classification scientifique (ou systématique) n'est pas arbitraire (comme classer par taille ou par utilité pour l'homme) mais elle est basée sur les relations de parenté évolutive. On regroupe les êtres vivants selon ce qu'ils ont (attributs communs : poils, plumes, squelette interne). L'exemple classique est celui du dauphin et du requin : bien qu'ils se ressemblent par la forme (convergence évolutive liée au milieu), le dauphin possède des poils et des mamelles (c'est un mammifère), tandis que le requin a des branchies et des écailles placoïdes (c'est un poisson cartilagineux)."
      },
      {
        title: "II. La méthode d'emboîtement",
        content: "La classification moderne utilise le principe des groupes emboîtés. L'argument repose sur l'ancêtre commun. Plus les espèces partagent de caractères, plus elles sont proches dans l'évolution. Par exemple, le critère 'squelette osseux' crée un grand groupe (les vertébrés). À l'intérieur, le critère 'plumes' crée un sous-groupe (les oiseaux). Le moineau et l'autruche appartiennent à la même boîte 'oiseaux' et donc à la plus grande boîte 'vertébrés'. Ce système visuel et logique permet d'éviter l'éparpillement de la connaissance et de prédire certaines propriétés physiologiques des espèces non encore étudiées."
      },
      {
        title: "III. Clé de détermination : un outil diagnostique",
        content: "Pour identifier un animal ou une plante inconnue, on utilise une clé de détermination, qui fonctionne par séries de questions binaires basées sur l'anatomie. (Ex: L'animal a-t-il des pattes ? > Oui > Ont-elles des articulations ? > Oui > Combien de paires ? > 3 > C'est un insecte). Cela prouve que l'anatomie dicte la position de l'organisme dans l'arbre de la vie. Il ne s'agit pas de jugements subjectifs mais d'observations descriptives rigoureuses."
      }
    ],
    exercises: [
      { q: "Quelle est la différence entre un vertébré et un invertébré ?", a: "Un vertébré possède un squelette interne comprenant notamment une colonne vertébrale, l'invertébré n'en possède pas." },
      { q: "Pourquoi le dauphin est-il classé parmi les mammifères ?", a: "Parce qu'il possède des attributs exclusifs aux mammifères : production de lait (mamelles), sang chaud, respiration pulmonaire, et présence de quelques poils résiduels." }
    ]
  },
  {
    title: "Leçon 3 : Les relations alimentaires dans l'environnement",
    intro: "La survie dans un écosystème impose une loi d'airain : manger ou être mangé. Cette leçon dissèque la mécanique du flux d'énergie depuis le soleil jusqu'aux super-prédateurs.",
    sections: [
      {
        title: "I. La loi de productivité et de consommation",
        content: "Il s'agit d'une démonstration thermodynamique appliquée à la biologie. La base de toute interaction alimentaire repose sur la conversion d'énergie. Les plantes vertes sont les seules capables (via photosynthèse) de fabriquer leur propre matière organique à partir de lumière et de minéraux purs. Ce sont les producteurs primaires. Les animaux sont obligés de consommer de la matière organique préexistante, ce sont les consommateurs. L'argument est simple : sans lumière, pas de plantes, et sans plantes, toute la chaîne animale s'effondre. C'est l'asymétrie fondamentale de la vie terrestre."
      },
      {
        title: "II. La structure linéaire : La chaîne alimentaire",
        content: "Une chaîne alimentaire est une modélisation du transfert d'énergie. Le sens de la flèche ('est mangé par') est crucial : il indique le flux de la matière. Exemple : Herbe -> Criquet -> Grenouille -> Serpent -> Aigle. L'argument mathématique de la chaîne est que seule une fraction (environ 10%) de l'énergie passe d'un maillon à l'autre. Le reste est perdu sous forme de chaleur et de déchets métaboliques. C'est pourquoi les chaînes sont généralement courtes (rarement plus de 5 niveaux) et qu'il y a toujours proportionnellement beaucoup moins de grands prédateurs que de proies herbivores dans la savane."
      },
      {
        title: "III. La complexité des réseaux trophiques",
        content: "L'argument de la stabilité de l'écosystème. Dans la nature, un animal ne mange que très rarement une seule sorte d'aliment (régime sténophage), et une proie est souvent chassée par de multiples prédateurs. Cet enchevêtrement forme un vaste 'réseau trophique'. C'est une garantie absolue de survie : si une proie disparait à cause d'une maladie, le prédateur peut se rabattre sur une autre espèce. Plus un réseau est complexe, plus l'écosystème est robuste face aux perturbations (sécheresse ou intervention humaine destructrice)."
      }
    ],
    exercises: [
      { q: "Qu'est-ce qu'un producteur primaire ?", a: "C'est un végétal chlorophyllien, le seul être vivant capable de produire sa propre matière organique à partir d'éléments purement minéraux et de lumière." },
      { q: "Donnez la définition exacte d'un réseau trophique.", a: "C'est un ensemble vaste et interconnecté de plusieurs chaînes alimentaires s'entrecroisant dans un même milieu naturel." }
    ]
  },
  {
    title: "Leçon 4 : La production de matière et les besoins des végétaux",
    intro: "Comment les plantes grandissent-elles sans jamais se déplacer pour chercher de la nourriture ? La plante est le premier chimiste de l'histoire, transformant la lumière en sucre.",
    sections: [
      {
        title: "I. Le végétal, usine chimique autotrophe",
        content: "L'argument central de cette leçon est que le végétal vert est un véritable laboratoire. Contrairement aux animaux qui transforment la matière organique, la plante la 'crée' ex-nihilo à partir de sels minéraux dépourvus de toute valeur énergétique pure. La feuille capte le dioxyde de carbone polluant de l'air, et les racines captent l'eau et les ions minéraux en profondeur. L'autotrophie est cette merveilleuse capacité à s'auto-suffire sur le plan matériel, en ne dépendant d'aucun autre être vivant pour se nourrir."
      },
      {
        title: "II. L'argument indispensable de l'énergie lumineuse",
        content: "Si l'on place une plante à l'obscurité totale durant plusieurs jours et qu'on effectue le test à l'eau iodée (pour révéler la présence d'amidon sur la feuille), le test est totalement négatif. Si on le fait sur une plante exposée au soleil radieux, la feuille rougit (test positif). L'argument est donc binaire et expérimental : l'énergie solaire est la clé d'activation électromagnétique (le 'moteur') de la réaction de photosynthèse. La chlorophylle (le pigment vert) agit exactement comme un panneau photovoltaïque moléculaire captant les photons envoyés par le soleil."
      },
      {
        title: "III. L'échange vital planétaire : l'oxygénation de la Terre",
        content: "Le bilan chimique de la plante sous la lumière est le reflet inverse exact de celui des animaux. L'argument expérimental historique avec la plante aquatique (l'élodée) placée sous un entonnoir de verre montre clairement la libération régulière de bulles de dioxygène, mais uniquement en présence de forte luminosité. Ces échanges gazeux font du règne végétal le véritable poumon régénérateur de l'atmosphère terrestre, neutre par excellence et sauveur face à l'excès de carbone de l'ère industrielle."
      }
    ],
    exercises: [
      { q: "De quoi a expressément besoin la plante verte pour fabriquer sa propre matière organique par elle-même ?", a: "Elle nécessite d'eau, de sels minéraux, de dioxyde de carbone et obligatoirement d'énergie lumineuse." },
      { q: "Quel est le précieux gaz bénéfique rejeté massivement lors du processus de la photosynthèse ?", a: "Le dioxygène (couramment appelé oxygène)." }
    ]
  },
  {
    title: "Leçon 5 : L'amélioration de la production végétale et animale",
    intro: "Les contraintes démographiques mondiales imposent d'optimiser la production agricole. Nous étudierons les arguments scientifiques qui valident l'usage des techniques modernes d'élevage et de culture, face aux défis de l'agriculture vivrière.",
    sections: [
      {
        title: "I. Argument de la rentabilité face au défi démographique",
        content: "Face à l'accroissement vertigineux de la population mondiale qui approche les 8 milliards de bouches à nourrir, les méthodes de production traditionnelles (agriculture paysanne extensive, élevage pastoral nomade) montrent des limites de rendement. L'argument sociologique et biologique impose une intensification des schémas de production. La génétique appliquée garantit la sécurité alimentaire : on recherche avec précision les races animales produisant un maximum de viande ou de lait avec une ration alimentaire minime (conversion ou indice de consommation optimal), ainsi que les espèces végétales mûrissant très rapidement en évitant les lourdes pertes liées aux saisons sèches."
      },
      {
        title: "II. Techniques génétiques appliquées : Croisement et Sélection",
        content: "Comment l'homme sculpte-t-il la nature pour ses besoins ? L'argument de la reproduction contrôlée (zootechnie) repose sur la sélection génétique drastique (épuration des faibles). Par exemple, en croisant une race de vache rustique extrêmement résistance aux tiques et à la chaleur tropicale (comme la race Ndama d'Afrique de l'Ouest) avec une vache de sélection occidentale hyper-laitière (Holstein), l'éleveur vise l'hétérosis : un individu métisse qui combine à la fois robustesse endémique et productivité extraordinaire. Dans ce processus, la technologie de l'insémination artificielle permet en prime de féconder des milliers de femelles avec la semence d'un seul étalon hors pair sans qu'elles n'aient besoin de se déplacer."
      },
      {
        title: "III. La gestion environnementale et le phytosanitaire",
        content: "Cependant, la génétique seule échoue si l'environnement est stérile. L'argument ici porte sur la logistique biochimique d'accompagnement : l'utilisation rationnelle des intrants. Les engrais complexes (NPK : Azote, Phosphore, Potassium) offrent immédiatement aux racines de la plante ce que des années de compostage feraient naturellement, générant une croissance foudroyante. L'utilisation pointue de produits phytosanitaires (bien que sujette à débat environnemental) garantit de sauver les vastes champs des ravageurs entomologiques (criquets) ou fongiques (champignons de mildiou). En parachevant tout élevage par la médecine préventive moderne vétérinaire (vaccins massifs contre la rage, fièvre aphteuse)."
      }
    ],
    exercises: [
      { q: "En quoi consiste pratiquement le croisement biologique imposé en élevage ?", a: "C'est l'accouplement forcé entre un mâle et une femelle provenant de deux souches ou races différentes dans le but ultime d'associer et cumuler leurs caractéristiques avantageuses chez leurs descendants (les hybrides)." },
      { q: "Quelle est l'utilité première apportée par les engrais dans le domaine de l'agriculture mondiale ?", a: "Les engrais ont pour but radical d'injecter et fournir artificiellement (et rapidement) de lourdes carences en minéraux structurels indispensables dont le sol serait démuni (ou appauvri par exploitation) pour forcer et maximiser la vigueur du végétal en accélérant brutalement son rendement global de récolte." }
    ]
  },
  {
    title: "Leçon 6 : Les fonctions de relation et le déplacement des animaux",
    intro: "La locomotion dans le règne animal n'est pas qu'une question de muscles, c'est l'art d'utiliser et de contourner les lois de la physique et des fluides. Plongeons dans la biomécanique terrestre, aquatique et aérienne.",
    sections: [
      {
        title: "I. L'argument de l'adaptation au milieu physique hostile",
        content: "La question fondamentale se résume ainsi: pourquoi tous les animaux de la faune ne se déplacent-ils point de la même et identique manière ? La raison repose de manière unanime sur les contraintes majeures de la physique universelle : les forces des fluides ainsi que l'incroyable pesanteur générée par la Terre (gravité). Chaque appendice locomoteur (qu'il soit patte, ailette ou nageoire caudale) est littéralement la résultante anatomique évolutive des lois de résistance. Par exemple, la gravité s'applique lourdement sur la masse osseuse d'un animal terrestre, son ossature doit donc être robuste, compacte et former d'imposants piliers architecturaux (ex: éléphant). À l'inverse direct, l'eau soutient la masse par la simple poussée d'Archimède mais paralyse les avancements de tout objet irrégulier, l'eau étante 800 fois plus têtue et dense à percer que l'atmosphère de l'air ambiant. Par conséquent, chaque espèce sculptée témoigne que la forme de l'organe suit aveuglément les diktats impitoyables de son fonction en son milieu respectif."
      },
      {
        title: "II. Les solutions d'adhérence terrestre : la surface et le ressort",
        content: "Sur l'espace rigide du sol ferme, on avance en prenant appui et impulsion. C'est le principe central d'action/réaction. La variabilité des vitesses entre mammifères dépend simplement et mathématiquement de leur surface de pose. Plus ton interface entre tes os et le sable est fine et réduite, au plus l'animal supprime les forces nocives de friction : le guépard (hyper-véloce) se hisse intégralement et ne coure que sur les infimes ongles de son extrémité (on le dit digitigrade au grand paroxysme de l'Onguligrade des antilopes juchées sur des minuscules sabots pointus de quelques cm carrés). L'Homme (ou l'ours) étant plantigrade pose toute sa plante de pied bien à plat, offrant la démarche la plus stable en équilibre possible de la nature au grand bémol de sacrifier la vitesse fulgurante de course. Le principe de la grenouille quantitatif est diamétral : sa phénoménale patte postérieure ne coure point; elle est organisée structuralement par d'épaisses fixations configurées tel un \"Z\" géant. Le Z permet qu'une exceptionnelle force d'énergie musculaire cinétique s'emmagasine puissamment comme la rétractation d'un très grand ressort mécanique en phase de compaction : au grand lâcher (la détente neuro-motrice), l'énergie stockée projette brutalement l'animal à des dizaines de fois la mesure de son propre module de masse inertiel, un prodige athlétique de bio-ingénierie absolue que les ingénieurs d'Homme n'égalent quasiment toujours point en termes d'efficience totale et d’encombrements à cause chaleur fatale des moteurs thermiques par l'acier lourd et gras de joints d'automates, c'était le paragraphe des saut et ressort des muscles pliables."
      },
      {
        title: "III. La maitrise hydrodynamique et maestria de l'aéronautique volatile",
        content: "A l'instar d'un sous-marin d'acier perfectionné par armées modernes, les gros poissons des abysses ou les requins profonds doivent transpercer et cliver la densité de colonnes océaniques pour ne point étouffer car ces derniers doivent nager inexorablement en apnées continuelles dans certaines eaux, ce design lisse et longiforme exempt de grandes cornes arquées (en forme d'un magnifique projectile aérodynamique nommé le grand fuseau effilé) leur permettent d'avoir le plus infime coefficient total de résistance frontale possible. Accompagné du mucus gélatineux à forte propriétés extra-lubrifiantes qu'ils secrètent allègrement de leur cuirasse dermique écailleuses pointées à envers afin des faire patiner majestueusement et de façon foudroyante les remous courants (phénomène physique pur hydrodynamique laminaire). Pour ce qui incombent aux seigneurs de tous les ciels : le vol pur et vrai a nécessité une des pires compressions évolutifs pour contourner un ennemi invisible qui est la masse gravifique de la lourdeur en de gigantesques cieux vides de l'oxygène des altitudes : L'Os. Si n'importe quel volatile (à l'image d'un grand aigle couronné royal d'envergure dépassant le m) avaient eu les os massifs, remplis gravement de lourds et compactes travées médullaires en calciums brutaux comme la robuste moelle osseuse centralisée des imposants bœufs ou rhinocéros de plaines, ses incroyables ailes (malgré d'hypothétiques et herculéennes musculatures hypertritiques gigantesques pesant lourds) auraient étés d'une triste incapacité absolue et cruelle de soulever et maintenir le volume global au milieu de l'air. Ainsi l'évolution généra son magistral contre argument creux et léger: les os longs purement ''Pneumatiques'', évidés et curés de la majeure parties de charpentes internes sans rien ôter du tout à leur très forte résistances mécanique croisées des rebords de tubes. Plus l'addition en l'adaptation fine avec les formidables et dures structures ultra emboitées des plumes rémiges primaires s'ancrant en levier dur de force."
      }
    ],
    exercises: [
      { q: "Décris et explicites scientifiquement quelle l'extravagante particularité principale de morphologie anatomique que possède précisément la magistrale patte d'un vertébré hautement sauteur comme l'est la fameuse grande grenouille et a quelle finalité motrice ça sert particulièrement ?", a: "Ladite patte exceptionnelle se retrouve drastiquement repliée sur elle se calquant sur l'architecture alphabétique de la fameuse forme d'un 'Z', dont tous les segments s'emboitent : ce fabuleux concept de grand ressort permet d'emmagasiner lors de très grosses contractions musculaires et nerveuses de gigantesques forces élastiques. Une détente à l'action brutale, ce ressort s’étire avec décompression soudaine avec violence sur le sol rocailleux permettant l'élan de son corps dans les espaces aériens, propulsant majestueusement aux lointains fuites la cible menacée envers tout les redoutables grand carnivores prédateurs terrestres comme la plupart des couleuvres très lentes en reptiles rampants avec le corps ventre de terre lourds." },
      { q: "Quelles sont alors les multiples rudes adaptations biologiques aquatiques concrètes dont témoignent et dont bénéficient en tous points des très nombreux poissons agiles pour grandement atténuer et très peu subir l'importante lourde friction paralysante provoquée par la très dense masse à l'eau visqueuse liquide ?", a: "Principalement c'est avant toute la forme profilé dit la grande ligne 'hydrodynamique de fuseau ou de larme ou pointe' dont est faite leur anatomie globale (un corps parfaitement ovoïde pointilleux à tête en bec dur et un buste large et conique d'une queue) qui coupe l'afflux d'eaux sans grandes turbulences néfastes arrière. Ces très fins et précis ajustements se surajoutent brillamment avec d'efficaces écailles superposées inclinées spécifiquement à la renverse sur l'arrière coulant pour non-accrochages du courant aquatique de fluides ainsi que par des couches immensément enveloppante par une très fine excrétion adhésive mais visco-élastique dite du liquide Mucus épidermique grandement lubrifiant le tout glissant de cet animal aquatique avec le milieu, l'empêchant l’aggripage mortel et paralysante par la très fortes pression physique sous eaux de mers comme des profondes criques douces d’où découlons par sources l'océanographie du Monde de l'aquaculture et marines aquariophiles. " }
    ]
  },
  {
    title: "Leçon 7 : Introduction aux notions de cellules et division cellulaire",
    intro: "Au-delà de ce que l'œil humain peut percevoir, se cache l'unité fondamentale de toute vie. Découvrons ensemble l'inimitable organisation de la matière vivante à l'échelle microscopique, prouvant que nous sommes une galaxie de petites vies coopérantes.",
    sections: [
      {
        title: "I. L'Universalité et l'Unité du socle vivant : l'argument de l'échelle d'observation",
        content: "Jusqu'au tout début de l'effervescent et grand 17ème siècle scientifique des astronomes, une théorie farfelue régnante pensait dur que de nos complexes organes, comme d'étranges chairs gélatineuses aux textures indistinctes, ou les multiples tissus rigides, étaient des masses compactes de glaise totalement homogènes de natures inqualifiables, comme le serait de vulgaire roches de granite compact ou encore comme un inerte et inamovible métal de fer. L'astucieuse invention très curieuse par les néerlandais du premier grossier Microscope de lumières, grâce à des éclats concaves arrondis du verre fin de cristaux superposées avec l'habile scientifique anglais Robert Hooke scrutant sans relâche d'un mince morceau découpé cru de l’écorce très commune arbre et tendre matière végétale de chêne Liège : a magistralement pulvérisé les faux et mensongers anciens paradigmes classiques de toute l'époque du grand âge philosophique (l'argument révolutionnant et prouvant l'aspect de granulaire). Ce savant homme vit que tel l'architecture méticuleuse fascinante que construisent l'industrieux insecte miel ruches d'abeilles : d'extraordinaires et d'innombrables minuscules petits et clos compartiments rectangulaires alvéolés d'un millième de largeur millimétriques tissaient toute les peaux entières végétales et mortes observées à l'écran. Il décréta fièrement que tous et complexes immenses autres êtres biologiques vivants, qu'il aillent de la plus inoffensive microscopique minuscule verdâtre petite paramécie unicellulaire d’eaux douces ou d'une algue, grimpant par l’immense grand géant arbre Boabab des très vieilles savanes sénégalaises africaines et indiennes d'Asie sans oublier par le fait imposants monolithes des colossales d'éléphants et du fantastiques super cerveau d'Homo sapiens Homme et Humain; se trouvent en toutes rigueurs constitués de multiples petits blocs inamovibles, structurelles 'briques de murs' autonomes de l'organisme et métabolisme interne vital global : nommés la grande appellation définitive La prodigieuse 'Cellules' de l'être. L'universel de l'argument prouve donc là que ces exceptionnelles petites fabrique nommées Cellule demeure obligatoirement d'un sens fonctionnelle à la plus infime de grande unité fonctionnelle d'un être du grand métabolisme capable de très nombreuses prouesses : manifester la synthèse de tout et pour tout une vie en interne avec autonomismes fonctionnelles."
      },
      {
        title: "II. Morphologie anatomique interne structurées Type des cellules",
        content: "A ce titre, Bien qu'elles puissent être extrêmement immensément et de manières infiniment très variées selon et par la grande et lourde cause ou fardeau de missions de leurs complexe physiologiques et de rôle d'activiste du fait de fonctionnement pur (donc, que l'exemple classique : une cellule très très fine et longue et rouge rubis sanguine et rondelette, ou de très longue musculaire striée pour les tensions électriques ne ressemblera globalement nullement à notre étoilé et long dendriforme cellules nerveuse ultra fines et bleutées transmettrices impulsionnelles des fils câblés d'un cerveau dit d’Un prodigieux lointain des 'neurone'). Toutes les magnifiques nombreuses cellules eucaryotes sans exceptions très aucune grandes dans le grand globe biologique partagent toutes et à parts égales et constantes une grande architecture interne singulièrement rudimentairement commune la charte fondamentale à des prouves inaliénables inébranlable manifestant explicitement l'incroyable unité d'un grand arbre parenté unifiant indéniablement du monde vivant terriens commun à tout ces êtres par d'autres arguments des éléments. Et cet argument visuel d'architecture rudimentaire à décrit l'absolue impérieuse obligation d'y trouver ou loger de 3 zones strictes anatomiques d’usines au complet fonctionnement dont elles partagent obligatoirement ensemble par convention: 1) Le prodigieux et denses pointilleux globe massif gris appelé Le NOYAU lourd (Le 'cerveau commandement' et l'archive suprême central de la cellule, celle là seule précisément qui abrite farouchement et amasse prudemment au loin, enveloppé fermement sous coque de nos très fragiles précieux longs chromosomes fils entrelacé d'acide aminés dits L'ADN et ses d'instructions codages génétiques de patrimoines d’identités et très rares secrètes d'héréditaire pour toute futures très nombreuses réplications fidèles) , ensuite vient obligatoirement La Mince très imperméable protection double couche de remparts douanière et semi perméables très fines nommée La grande Membrane cytoplasmique cellulaires grasse souple (le rempart d'actions à guets de douanes qui s'occupe seule à d'en contrôles régulant la d’importations majeures intenses et continues d'énergies, échanges à laisser l’extractions vers des très nocifs extérieurs des impuretés résidus métabolique sans relâches en permanence doutes), et la toute dernière très épaisse matière molle liquide appelée : Le Cytoplasme aquatique aqueuse visqueux épais. C'est l'épaisse la douce matrice transparente d'un milieu nutritif hydratée contenant toute de petites très diversifiées boules d'infrastructures fonctionnelle actives les 'usines de tri d'énergies de synthétisation protéines ' dites microscopiques et laborieuses ouvrières du monde : Les Organites multiples ou des minuscules chloroplastes de granums verts solaires mitochondries productrices centrales pour un monde la plante ."
      },
      {
        title: "III. La fascinante dualité du Monde: Unicellulaires VS Les Grands complexes Pluricellulaires : Coopération versus Égoïsme ou Triomphe.",
        content: "On dénote qu'une très grandes majorités des primitifs microorganismes hyper archaïques très primitifs terrestres et si âgés aquatiques par ces eaux d'antiquité marines froides, ont unilatéralement fait ce fameux grands choix rudimentaire évolutif crucial et risqué et du grand pari radical par survivre en conservant à des d'une structure rudimentarité pure pour garder : de littéralement ne l’habiter qu'exclusivement sous cette modeste et unique formes très modeste dite pour un ou un seul microscopique et unique élément vital de 'Organisme en total de la Monocellulaire - seul et Unicellulaire pur archée' donc fait à base seulement et par unique 1 toute petite bulle de cellules, unique isolée. Celle-ci englobant et se charger du lourd d'un fardeau ou d'incomber d'absolument de tout et de toutes multiples fonction complexes par elles toute en elle entière (elle gère de faire l'avalement la nutrition, en même pour tous l’unique la d'excrétion , à la locomotion en nageant dans sucs par son flagelle à ciliatures très complexes vibratiles avec ses minuscules la divisions). Citons la d’agressifs virus à très archaïques bactéries microbienne des putréfactions rudes du sol souterrains profond infectieuse et d'eau souillés d’extrêmes et aux des amibes ciliées paramécies et parasites . C'est là pourtant hyper d'une efficacité foudroyante la division car cela ce clonage sans s'embarrasser de se copier eux en par divisions par une ou simple binaire scissiparité foudroyante au très vif cycle folle très d'à peine tous du court temps chrono d'exact le délais grand et ultra courts très des incroyables à toutes les infimes en 20 doutes aux minutes brèves se reproduisant folle à grande allure ! Mai par hélas malencontre et bémol fatal l'obstacle tragique et dur pour d'eux par là taille c'est ce cela rend fatal à infiniment être inéluctables très petits très microscopiques pour de si des très courtes fragile vie , lourdement handicapante soumis a toutes merci aux prédateurs des climats rigoureux brusques sans grandes ressources en eau . L'autres pan d'exceptionnelles de l'armée en espèce de grandes évolutions l’Homme en sont de farouches ont pu franchir allègrement de grands ponts aux franchissements par ce palier miracle et dur des plus vertigineux du plus extrêmes étapes complexe qui caractérise pour son aboutissements le summum des aboutissant formelle à la grand de fabuleuse 'grande de complexités des coopérations multiples ou du Pluricellulaires' du développement métaboliques très des macro organismes très et extrêmement géantes à l'incroyables formes à de fantastiques diversités de millénaires de tailles variées du lion au tigre au palmier de mer à notre galaxie cérébrales: la plus de colossales et stratifiés en denses innombrables d'illimités amas cellulaires immenses formants milliards de structures de petites multiples très groupées cellules agglomérat et serrées côte à ces côtes de façon serrées au jointures fines de millions aux milliards qui des d’ensembles de se partagent rigoureusement de prodigieux travaux, les taches avec des affinités qui fusionnant forment l'unique un et merveilleux pour 'Tissus du muscles ou sang ' puis ensuite avec autres ce forment de grands super 'Le complexe des d’Organes dur du Foie , cœur , œil de lumières'. Cette splendide immense d'association des sociétés microscopiques tissent toute des la miraculeux chefs-d'œuvre de vie qu'il existe et ce au passage fantastiques mais a un rude très lourd d'investissement de complexité de prix par des l'usure prédateurs par pannes majeures ou vieillissent du très temps et cancer désorganisation tumorale avec complexités nutrition avec la de nécessiteuses circulatoire des liquides complexe et sanguins en permanences réseaux tubulaires avec un risque grand de dégénérescence avec la nécessites des un flux d'apport oxygéné en cœur par et poumons aux centres sans arrêts ou la le mort viendrait irrémédiablement très très foudroyante sanctionnés des organismes du pluricellulaire si un ensemble tissu et central du cœur et veines lâche ou s’interrompt le de très petits secondes l’Oxygénations avec son de nutriments en sels de sang de glucose pur. "
      }
    ],
    exercises: [
      { q: "Quelles y sont dont les seules ou les toutes des fameux la 3 prodigieuse aux la ou principales très grosses composante très majeur pour parties distinctes obligée par constitutives fondamental d'une anatomies aux cellules d'un animal aux modèles standards eucaryote animales dite typiques de structures ?", a: "C'est obligatoirement et d'être composantes majorent de base toujours pourvue l'une La pellicules membraneuses épaisse du d'enveloppe barrière cytoplasmiques sélective grasse extérieure aux corps, L'immense fluide mer de cytoplasme avec eau nutritive internes visqueuses au dedans du corps d'un l’aqueux baignants des la multitude d'usines à organites , en suite pour tout diriger enfin avec cet le dernier en sphères sombres grumeleuse dit au cœur central de la sphères : et L'inévitables dense globe le Noyaux massifs central contenant du des grands d’instructions avec l’ADN ou patrimoines très de chromosomes fils vitaux et l'hérédité pour de l'immenses génomiques gène avec l’être individuelles de espèces distincte de vie." },
      { q: "En simple compréhension c'est que se définit que très et comment et de façon simple un organisme la qualification du terme très d'Unicellulaires rudimentaires très pour ces microorganismes ou en primitives de vie formes animales ou micro végétale petite très d’eaux douces ou micro paramécies avec le règne microbien des fameux bactéries du sols  ?", a: "Un Unicellulaires (organisme ou être la biologiquement primitive rudimentaire seul d'archaïques vie) il est de nature en simple de nature vivants minuscules et très invisible et ne s'être formés et formés fait rudement biologiquement avec construits par très la plus unique une l'unique , toute d'un petit isolée a la simple toute unique 1 pour très d'un bloc petit aux seule de cellule unique sphère très isolée, capable pour se diviser toute indépendante à la et et capable très isolée et pourvues d'assurée absolument l'unique très de tout pour les l'ensembles avec ou très la l'intégralités grandes au sein pour toute pour ses grands très physiologiques avec d'exigences et toutes d'aux autonomes très son métabolisme intime tout de ses activités seules avec complètes seule à la des avec d'ensemble sa propre fonction pour d'actions de son toutes d’énormes et pleines les métabolique et fonctionnels en nutrition très avec tous la de reproduction par isolément totale seule ou en d'elle unique propre des besoins très intimes métabolismes en intégrité totale ou fonctionnels vital ou respiratoires (ex : le microbe archaïque paramécie ou un grand flagelles virulents de maladie la grande du très micro des bactéries)." }
    ]
  },
  {
    title: "Leçon 8 : Comment obtenir une nouvelle plante ? La Reproduction et la Multiplication végétative",
    intro: "Il n'y a pas que les graines pour donner naissance à une plante ! La nature (et l'agriculture) a su inventer des moyens directs de faire du 'clonage' végétal pour s'étendre rapidement, ce qu'on appelle la multiplication végétative. Comprendre ces mécanismes c'est maîtriser la souveraineté alimentaire d'un pays.",
    sections: [
      {
        title: "I. La reproduction sexuée universelle par les graines : Rôle de la fleur",
        content: "La classique et si poétique fleur est au centre de l'argument de la procréation biologique. Derrière l'apparat enivrant des sépales et la couleur attractive des beaux pétales, se dissimulent avec ruse de purs organes génitaux, parfaits outils mécaniques et chimiques dédiés à figer l'hérédité génomique future des plantes fleuries dites des Angiospermes du milieu naturel floristique terrestre mondial. Les grandes étamines forment majestueusement l'organe à part entière dit d'essence mâle; ils vont alors avec prodigalité immense concevoir et projeter la poudre miraculeuse des myriades pollens volatilisant avec vent et butineuses et la vie future et l'information masculine fertile d'espoir aux cieux libres d'allée. Pendant tout ce précieux temps figé sur la sommité, Le grand très dense organe creusant, dit très d’épais pilon tubulaire dit ou du Pistil majestueux aux centres est de toute évidences l'imposant et indispensable organe d'intime femelles pour y conserver un grand coffre-fort le but ultime ou l'essentiel aux entrailles, l’incroyable l'ovule fertile mères très pour protégé; du l'intérieur et doux de tout son vaste l'opaque profond le sac clos du profond l’Ovaire mystérieux."
      },
      {
        title: "II. L'argument mécanique sans graines : La multiplication végétative naturelle",
        content: "Certaines plantes exceptionnelles ont découvert comment sauter par ruse d'évolution la laborieuse étape sexuée si risquée et incertaine avec ses fruits si fragiles d'être ou la semence. Cet argument décisif c’est d'appellation et l'acte de la simple et rudimentaire : ''La Reproduction a-sexuée et de la multiplication la dite Végétatives''. Le principe inouï ici est flagrant : les organismes exploitent la pleine vitalité extraordinaire dit un grand d'un pouvoir 'totipotentes' incroyables contenu intrinsèquement chez de multiples à quelques l'unes les très nombreuses la végétales de ses de souche très uniques des propres les de cellules primitives très souche uniques la des de ses tissus banals du tiges, tiges aux troncs, tiges ou mêmes aux racines ou même avec parfois la de larges épaisses feuilles dures et grasses de cactées, pour alors très brutalement d'un coup pouvoir alors tout à s’en régénérer de se reproduire seules en redonnant magiquement corps en tout seul un et très entier à un totalement nouvelle copies d'arbre entières plantes entières feuillues ! Ceci en se passe avec ou l'homme s'inspirant avec ou l'aide du naturelles la fraise créant d'une ses longue des rejets ou racines traçantes aux appelés Les grands Stolons fuyants verts, Ou ou encore du majestueux le cas géologiques ou géophysique par le fait massif et souterrain comme l'échappée d'un rhizomes enfouis (Les grosses tiges souterraines grasses rampantes qui percent la terres et le sable très loin de son parents en refaisant ou créant la repousse et des dizaines des plantes lointaine : telles l'exemple les lianes souterraines très les menthes la de l'herbes, le dur chiendent, fougère rudes rhizomatiques d'un bois), Ou le spectaculaire organe géant tubéreux gonflé l'exemple majestueux de ce précieux le Bulbe gros épais ou le féculent Tubercule plein d’amidon la racine d'un de patate (qui bourgeonne mystérieusement après les mois en redonnant racine tige des multitudes de plants clones). Chaque rejet la donne de ses des individus aux ADN cent et pour % cent de strictement identiques et par copie conformes clones."
      },
      {
        title: "III. La maitrise agronomique humaines forcée (Le Bouturage, Marcottage et Le Greffage)",
        content: "Impressionnés à juste titres depuis et par cette ruse évolutive et folle la propension et d'adaptation végétale de la vie avec cette autonomie régénérative, Les scientifiques paysans et techniciens agronomes modernes exploitent cela violemment pour les besoins en nourriture avec l'utilisation très agressive et rudimentaire de plusieurs de quelques pratiques techniques chirurgicale d'agriculture la et dites à part de multiplication dites Artificielles d'agriculture et forcées : Le grand principe le processus Le fameux Bouturage. Son argument pratique fondamental consiste l'acte très d'amputation : très violemment a inciser cliver pour de carrément ou la de sectionner la ou très le découpant ou couper l'une avec une franches lame pour par le tout petite de courte un net fragment entier d’une longue petite une branche avec bourgeonnantes tiges saines à de feuilles ou une pousse tiges la mères porteuses de beaux des et des la multiple nombreux aux de multiples grands l’yeux embryonnaires (le grand 'bourgeons') pour du d'un arbre d'un parents d'adulte saine pour de force très enfoncer dans le la et l’enfouissement au cœur d'humus et frotter très par de l'enfouir du plongeonnant dans un bon de vase aux du sable moite sol le au terreau ou riches mouillé, elle créera miracles pour avec temps très vite au bout avec patience du petit moignon au temps de sa bas très de toutes et des vigoureuses de longues les nouvelles multitudes racines autonomes adventives sans besoin racine de la mère en formant le de ce et la vite donnant d'un bébé seul ce sera devenu d'un tout très indépendant majestueux futur plant (exemple très banal et répandu facile : la rose, le manioc manioc des de très champ). L'autre complexe la et l’astucieuse chirurgie avec le la procédé délicat est appelée Le fin Le Greffage la. Son argument ultime n’est pas d'en faire de la faire raciner en des terre et sables une plante mais c'est par cette action qui repose de la fusion chirurgicale : très consiste de lier souder et marier à vif un greffon tige greffon de fragment à un la les chairs en cicatrisant de la tige blessées à avec un d'une tige aux le des blessure de avec porte le végétal appelé un rustiques les la bases la sauvage à et au très dit dit ce très Porte-Greffons (Un fort arbuste d'une plante de bas le végétal sauvages de bas rude avec aux grandes les de ses grandes fortes les énormes très résistantes de multiples réseaux radiculaires racines profondes rustique au sec , ou climat dur terre, ou du froid gel ) et avec de l'insertion encoche sur ladite tiges ce au-dessus des au la petite tige à insérer d'une espèce végétales très dites d’intérêt d'homme qui on en appelés dite en terme le Greffon fine (Le morceaux la de qui branche donnerons fruit un fruit d'excellences sucrée charnues désiré) doutes pour un unique but faire cumuler l’immense le la de des caractéristiques aux deux au pour combiner et avoir associer deux des la grandes un forces par cette seule qualités l'excellente union hybrides . Ex: Greffer les clémentines oranges acides sauvage avec et ou des fragiles fines les avec de citron douces."
      }
    ],
    exercises: [
      { q: "Quelles y des est quelles avec l’origine la par est dont la et précise anatomique définition en exact terme botanique la rudimentairement concrètement à pour concrétiser de façon d'actuelle et ce que qu'il l'on nomme l'être et la caractérisations de la chose définie que du et d'un dite Bouturages en sciences d'horticoles très la des agricultures agronomie végétales agricoles de maraichère de campagnes sénégalaises ?", a: "Le bouturage est la technique de prélèvement volontaire d'un tronçon végétatif d'une plante (feuille ou tige) appelé 'bouture', et de l'enfoncer dans un milieu favorable (terre ou eau) pour qu'il développe ses propres racines artificielles adventives et donne un nouvel individu complet identique à son prédécesseur, sans jamais utiliser une quelconque fleur ni formation sexuelle aux graines ou des étamines mâle ni de tout acte de fécondations de pollinisateurs extérieures de femelles pollens et ni des ovaire pistils d'un grain ni de floraison ni pollen de rien du au en un doutes ovule fleurs pour pollens." }
    ]
  },
];

export const svt6eLessonsContent = lessonsData.reduce((acc, lesson) => {
  acc[lesson.title] = (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-6 md:p-10 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 opacity-10">
          <Leaf size={160} />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-100 rounded-full text-sm font-medium mb-4 backdrop-blur-sm border border-emerald-400/30">
            <BookOpen size={16} />
            <span>SVT • Classe de 6ème</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight max-w-3xl">
            {lesson.title.split(' : ')[1] || lesson.title}
          </h2>
          <p className="mt-4 text-emerald-100/80 text-lg max-w-2xl leading-relaxed">
            {lesson.intro}
          </p>
        </div>
      </div>

      <div className="grid gap-8">
        {lesson.sections.map((c, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-md">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-xl border border-emerald-200 dark:border-emerald-800/60 shadow-inner">
                {i + 1}
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-4 leading-tight">
                  {c.title}
                </h3>
                <div className="prose prose-emerald dark:prose-invert max-w-none">
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg whitespace-pre-line">
                    {c.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {lesson.exercises && lesson.exercises.length > 0 && (
          <div className="bg-slate-50 dark:bg-slate-900/40 rounded-2xl p-6 md:p-8 border border-emerald-200 dark:border-emerald-800/50 relative overflow-hidden mt-6">
            <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
            <h3 className="text-2xl font-bold text-emerald-800 dark:text-emerald-400 mb-6 flex items-center gap-3">
              <Activity className="text-emerald-500" />
              Exercices d'Application
            </h3>
            <div className="space-y-6 pl-4">
              {lesson.exercises.map((ex, j) => (
                <div key={j} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative">
                  <div className="absolute -left-3 -top-3 w-8 h-8 bg-amber-400 text-amber-900 font-bold rounded-full flex items-center justify-center shadow-sm text-sm">
                    Q{j + 1}
                  </div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 text-lg mb-3">{ex.q}</p>
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-100 dark:border-slate-700/50">
                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide mb-1 block">Réponse attendue :</span>
                    <p className="text-slate-600 dark:text-slate-300">{ex.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
  return acc;
}, {} as Record<string, React.ReactNode>);

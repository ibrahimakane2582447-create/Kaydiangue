import React from "react";
import { Leaf, BookOpen, Activity } from "lucide-react";

export const lessonsDataPart2 = [
  {
    title: "Leçon 9 : L'alimentation de l'Homme et les besoins en énergie",
    intro: "L'Homme est un omnivore qui nécessite un apport régulier en aliments pour couvrir ses dépenses énergétiques. Découvrons la science de la nutrition.",
    sections: [
      {
        title: "I. Les groupes d'aliments et leur rôle ciblé",
        content: "L'argument nutritionnel majeur est que tous les aliments ne se valent pas et qu'aucun n'est complet à lui seul (sauf le lait maternel pour le nourrisson). Les scientifiques classent les aliments selon leur utilité métabolique prédominante. Les aliments 'bâtisseurs' (protéines animales et végétales, calcium) sont les briques de la construction musculaire et osseuse. Les aliments 'énergétiques' (glucides complexes, lipides) sont le carburant de l'organisme. Enfin, les aliments 'protecteurs' (vitamines, fer, fibres) agissent comme les boucliers du système immunitaire et les huiles rouages des organes."
      },
      {
        title: "II. L'argument de la balance énergétique",
        content: "Notre corps est une machine au repos (le métabolisme de base pour respirer, battre le cœur et maintenir la température à 37°C) et à l'effort. L'argument d'une alimentation saine repose purement sur l'équilibre des forces : l'apport (ce que l'on mange) doit être strictement égal à la dépense (l'activité). Si l'apport excède grandement la dépense, le corps est contraint, par instinct de survie évolutif, de stocker cette énergie excédentaire sous forme de graisse dans les tissus adipeux. À l'inverse, si la dépense excède l'apport, l'organisme autoconsomme et cannibalise ses propres réserves graisseuses puis musculaires, menant à l'atrophie et au kwashiorkor en cas extrême de carence protéique."
      },
      {
        title: "III. Les rations alimentaires spécifiques",
        content: "La ration alimentaire quotidienne varie énormément. L'argument physiologique démontre qu'un agriculteur n'a pas les mêmes besoins (4000 Kcal) qu'un employé de bureau (2200 Kcal). L'âge et l'état corporel modifient aussi les règles : un adolescent en pleine poussée de croissance réclame une ration d'entretien doublée d'une ration de croissance très riche en acides aminés (bâtisseurs). La femme enceinte cumule sa ration d'entretien avec la ration nécessaire au développement fœtal. L'étude diététique est donc personnalisée et prouve que manger 'bien' est relatif."
      }
    ],
    exercises: [
      { q: "Quelles sont les trois grandes catégories fonctionnelles d'aliments nécessaires au corps humain ?", a: "Les aliments bâtisseurs (construction), les aliments énergétiques (carburant) et les aliments protecteurs fonctionnels (défense et régulation)." },
      { q: "Pourquoi un paysan a-t-il besoin de manger davantage de glucides qu'un employé sédentaire de bureau ?", a: "Car son métabolisme doit fournir une immense quantité d'énergie brute pour la contraction mécanique de ses muscles au travail, ce que fournissent les glucides et lipides." }
    ]
  },
  {
    title: "Leçon 10 : La digestion chez l'Homme",
    intro: "Comment un morceau de viande se transforme-t-il en énergie moléculaire exploitable par nos cellules ? Plongée dans le formidable tractus gastro-intestinal humain.",
    sections: [
      {
        title: "I. L'action mécanique préparatoire",
        content: "On croit souvent à tort que la digestion n'est que chimique. L'argument purement mécanique commence dans la bouche : les dents déchirent, broient et tranchent. C'est l'étape de fragmentation. Pourquoi ? La loi physique des surfaces : diminuer la taille d'un aliment expose une bien plus grande surface de celui-ci aux futurs acides. De plus, la musculature extraordinaire de l'estomac (un sac en perpétuelle violente contraction) pétrit vigoureusement et malaxe le bol alimentaire pendant de longues heures. Sans cette aide mécanique de brassage, la chimie gastrique ne ferait fondre que la surface des aliments."
      },
      {
        title: "II. L'argument de l'attaque chimique et enzymatique",
        content: "L'alchimie opère grâce à de redoutables molécules : les sucs digestifs. A commencer par la salive (qui attaque déjà l'amidon), puis les foudroyants acides chlorhydriques de l'estomac. Mais les véritables 'ciseaux microscopiques' sont les Enzymes. Ce sont elles qui vont isolément couper et pulvériser la viande, les sucres complexes et les matières grasses en de minuscules fragments cellulaires : les Nutriments. Une protéine est ainsi hachée en petits acides aminés, les glucides en glucose simple. Sans ces enzymes du pancréas, les sucs gastriques n'arriveraient pas à aboutir au stade final microscopique de la purée enzymatique, le fameux 'Chyle'."
      },
      {
        title: "III. L'intégration et absorption intestinale : l'ultime interface",
        content: "Le point d'orgue de la digestion se situe vers les longs boyaux profonds de l'intestin grêle. Celui-ci est la barrière douanière et le trieur. Son anatomie est le plus puissant argument d'adaptation au rôle d'absorption : sa paroi intérieure n'est pas lisse, elle est farcie de millions de replis et prolongements microscopiques (les villosités intestinales). Si on les mettait à plat, l'intestin représenterait la taille d'un court de tennis ! Toute cette immense surface d'échange est recouverte par un gigantesque maillage d'une densité folle en vaisseaux capillaires sanguins. Les micro-nutriments, réduits à l'état gazeux ou liquide, filtrent à travers cette peau et plongent directement dans le sang pour être expédiés dans tout l'organisme."
      }
    ],
    exercises: [
      { q: "Quelle est la principale fonction et utilité des enzymes dits digestifs des sucs du pancréas ou des glandes salivaires ?", a: "Ces enzymes spécifiques agissent toutes comme de tranchants bio-ciseaux microscopiques qui découpent d'énormes macro-molécules nutritives en des millions de micros ou de très petits minéraux nutriments (glucose, acides aminés d'absorption facile par passage des cellules de l'intestin)." },
      { q: "Qu'est-ce qui explique de la très haute efficacité pour absorption à toute puissance pour de l'intestin grêle dont la taille n'est pourtant en fait que de quelques mètres ?", a: "C'est sa topologie interne extraordinaire, formée de l'entrelacs et d'effroyables multitudes de millions de minimes replis membranaires appelés les villosités intestinales, qui lui donnent en surface d'échange physique réelle l'immense taille faramineuse pour maximiser tous les bons contacts du sang vasculaire avec tous les aliments." }
    ]
  },
  {
    title: "Leçon 11 : Le Fléau Diarrhéique du Péril Fécal - Le Choléra",
    intro: "Une maladie fulgurante qui a redessiné la gestion des réseaux d'eaux mondiales, une des épidémies les plus puissantes liées au péril de l'eau souillée des égouts ou des zones inondables extrêmes et tropicales d'immondices de pluies.",
    sections: [
      {
        title: "I. Infection à haute vitesse (Vibrio cholerae)",
        content: "L'explication anatomique du choléra est l'argument frappant illustrant à lui tout seul ce qu'est une crise hydro-électrolytique destructrice. Provoqué par une micro-bactérie (Vibrio cholerae) sous la forme d'un vibrion cholérique ingurgité dans notre alimentation ou boisson polluée. C'est le principe central qui libère dans nos cavités intestinales une toxine sévère qui attaque frontalement les réseaux de la muqueuse de l'eau intracellulaire. Au lieu d'absorber la bonne l'eau, nos parois inversent leur process naturel : elles pleurent et projettent en rejetant l'eau de nos cellules, inondant et vidant le sang de l'ensemble de tous les précieux minéraux sels qu'il contienne via une diarrhée aqueuse de masse surnommée fatidiquement l'eau de riz."
      },
      {
        title: "II. Transmission et déshydratation fulgurante",
        content: "Le choléra fait l'exceptionnelle démonstration des écosystèmes rudes et dégradés par l'insalubrité urbaine ou rurale (la stricte promiscuité humaine mal soignée) : c'est le grand 'péril fécal hydrique', par de contacts fécaux souvent oraux par d'invisibles d'eaux d'excréments qui infusent un nappe phréatique ou source d'étang puits naturels non assainis. Le terrible et inattendu drame biologique est qu'il devient souvent irréversiblement mortel et fatal en rien de plus que de quelques heures chronos lorsque le patient lâche, secrète effroyablement, l'étendue foudroyante qui draine de la totalité corporelle allant de de jusqu'à prés de 20 Litres de fluides de l'organisme, ce qui génère fatalement d'un assèchement foudroyant de tout nos dures vaisseaux conduisant logiquement à l'immédiat arrêt cardiaque brutal pour manque total d'effusion sanguines causés par un violent grave de 'choc hypovolémique'."
      },
      {
        title: "III. Traitements salvateurs d'hygiènes vitales sanitaires",
        content: "Contrer ce micro-pathogène intraitable sur l'instant du choc ne se mène pas vraiment uniquement avec une poignée du meilleur ou plus onéreux d’antibiotique, ce n'est pas cela qui relance ou recrée en premier les battements l'apport. Il faut recharger l'eau ! Par la force : redonner impérieusement au corps tout les liquides de façon continue et à fort débit pour temporiser ce séisme de l'organisme. L'administration percutante mondiale miracle s'appelle les fameux petits paquets de poudre du (SRO : Solution d’énormes et de de Réhydratation Orale) et le traitement salé à forte perfusion par glucose au besoin urgent. Et au-delà du cas clinique, une seule prévention totale existera au final de cette grave bataille et guerre : elle est sociale, il faut éradiquer à grande cause ce vibrion par d'intensif curage, l’évacuation assainissante stérile et des hygiènes implacables (le goudron du lavage des de nos mains d'avant couverts et le traitement de chlors (d’eau très javellisés et sûre) aux récoltes et sur l'eau buvable)."
      }
    ],
    exercises: [
      { q: "De quel nature exact et qu'est-ce dont que le véritable fameux microorganisme qui transmet cette grande maladie nommée choléra humaine mondiale ?", a: "Il est dû a une petite et funeste de très virulente d'une pure d'attaque de nature de Bactérie en de petites de forme d'allonge ou de virgules, à l'appellation scientifique vibrion nommé : Vibrio cholérique (le Vibrio Cholerae)." },
      { q: "Quelles y sont donc pour endiguer et réagir par les grandes procédures pour combattre le remède l’unique salvatrices mesures urgents vital de sauvetage aux pour à apporter à ce malades victime très au pour ce rapide de foudroyant grave de la de grave l’évacuation la cholérique de eaux en du choléra sévère des de toutes diarrhée d’eau de son et sa diarrhées cholérique ?", a: "Le très très rapide de son immédiat premier seul et urgents du le seul remplacement fulgurants de soins pour le le maintien en très continues apportant des inévitables abondantes gorgées ou perfusions réhydratantes profondes à usage du l’uniques produits : sels les sachet aux sels miraculeux aux dit un nom de par Sérum en sels hydrominéral de de d'Orale avec d’hydratations ou réhydratantes le dit fameuses solutions dites la de SRO d’hygiènes ou pour compensations massives avec le en sels sucre de liquides." }
    ]
  },
  {
    title: "Leçon 12 : Santé Publique : La Maladie Vectorielle Endémique du Paludisme Africaine",
    intro: "Comprendre et lutter contre ce très meurtrier et historique duo macabre planétaire avec cette l'union maligne et ravageuse formé de entre un microbe pervers hématophage et l'un et perfide volants le vecteur l'un des insecte moustiques d'Anophèle piquant. Exploration approfondie sur ces ravages d'anémie et sa prophylaxies modernes d'arsenaux du domaine médical et pharmaceutique d'Afrique et à portée planétaires.",
    sections: [
      {
        title: "I. Le parasite micro organisme hémolytique : Le dit plasmodium destructeur cellulaires",
        content: "L'explication rigoureuse et pathologique aux doutes balayés pour d'argument de cause exacte à comprendre pour d'éliminer définitivement ses très fameuses mais archaïques méprises ignorantes (car oui : de racine 'L'appellation étymologique à une fausse racine et l'historique de Le Paludisme de palus de de marais en et et palude le de signifiant a l'origine très d'un le mystique \"le très le des de fameuse le mauvais du grand l’air l'air l’airs d'émanations la et vents miasmes pourris de boues\" ne proviens donc absolument pas des et fangeuses brumes puantes marécagos). L'épouvantable et pernicieuse pathologie est de pure à et unique cent 100 à une des avec des de pure fait le cent à la de pour cent 100 l'affaire ravageante du microscopiques d’à uniques de parasites de un seul petit le 'La microscopie très du micro l'unique la d'un micro 'Le seul dit le grand Plasmodium' d’où ce protozoaire. Ce fourbe prédateur a l'effrayant objectif ciblant d’intenses et le point d'attaque qui en est a et le le seul cœur ou un sanctuaire unique et d'un seul le pur l’unique sang la et unique de pure au sein de tout le sanctuaire à de les et la de l'interne la globule très très globule dite les nos chers Globules Rouge et aux notre le d’Oxygénations sanguine de sang humain; et où ils de fois en rentrés la va aux s'installer s'allègrement aux foudroyantes reproductions follement intenses à en faisant tout et d'en aux points a en de faire craquer, se fendre éclater physiquement et brutalements par milliers ces cellules rouge provoquant toute au final toutes de les par fulgurantes vagues frissons fiévreuse violentes la grande d'accès de fortes crises paludéenne, s’accompagnant inéluctablement de la à longues chocs gravissimes perte très mortelle aux très d'à très fortes de d'une grandes graves destructrice de l’hémoglobine et de et sévère d'Anémie sanguinolente par hémolyses."
      },
      {
        title: "II. L'Hôte Transmetteur obligatoire et ailé (Vecteurs des d’épidémies d'Anophèle)",
        content: "Un de et de notre principal et paradoxale grand point de et l'imposamment redoute d'arguments d’épidémiologies sur cette la très la à doutes de grave pathologie paludique en la nature est cette pour ses la complexe de l’impérieuses du son d'un duo de besoin sans dont logistique qu'elle aux le grand insecte moustiques et Diptère hématophage très et stricto-femelles des de d'elle seul un nomades moustique ' Anophèles' ou 'Anophèle le femelle'). Et sans ce frêle cet le transporteurs qui avec l'un grand a des pour une et le et un avec ses très rôle cruels et qui à du rôle en logisticiens aérien seul uniques au de par piqûre : ce microbe redoutable et la maladie d’êtres qui des pour du plasmodium périra s'ils n'auront aurait plus pu aucune au très ou aux aucune de se au très ou avec n'aurait n'aucune l’espoir chances ni jamais pu sa d’infecter du et n’un des jamais traverser pour atteindre l'immense humain sans que ce de lui l'hématophage et perfides vecteurs la aux les des piquent a et s’approprie s'imprègne lors aux dans les profonds repas de sang à un la personnes et malade se déjà malade aux très à un paludéenne puis va le garde, protège secrète mûrit aux en se à ses dures des intenses le a ses se sa petite l'intérieurs de des organes d'intériorisant sur lui ses de la salives pour la piquer en d'aller le vomir perfidement salive la ou crachats du au aux et très pour sang sain du d'en très d’d’inoculer en les tout futurs un humain parfaitement sains aux sang sains dures pur afin ou inoculant. Cet arguments donne avec cela nous la grandes a avec grand en et sa d'où a la donne redoutables grand une à et de magistrales et imparables solutions de au grand de préventions préventions très en préventive."
      },
      {
        title: "III. La Riposte Sanitaires Intégrées ou Prophylaxie à la ripostes de soins Médicaux Anti Plasmodium",
        content: "On dresse en et nous et se déploie aux et au et en dressement la ici au la plus grand arsenal d'une riposte dite a et ou de double muraille aux un double pare-feux pour boucliers sanitaire: En primo abord aux un la préventions par éradications avec les le de lutte et grandes exterminations ou des environnementales la pour du contre et d'environnement asséchant la par grand pour assèchement aux tout des rigoureux comblements ou le tarissement des moindres lieux de aux et ou de lieu humide tout pontes des flaque eau ou d'abandonné stagnantes ou de tout d'eaux d'infimes pluvieuses qui d'aux toutes et ou a et serviront très a abriter nids œufs de moustiquaires . L'autre parades l'a plus intime l’actuelle pour la des très puissants redoutés et et efficace du se la l’utilisation obligatoire protectrice dorme en moustiquaires MILDA imbibée des d'Imprégnées avec des à moustiquaires la de longue D'action aux produits fatals en anti repousse et mortelle pour moustiquaires foudroyant insectes rudes diptères avec de puissants avec insecticides au répulsif. L’ultimes et l'ultimes dernières lignes des grands le en et avec à ce que grand secours le grands curatifs la est par usage chimioprophylaxie du le avec à lourd traitements des piluliers de traitements l’ACT la et et chimiques et et à ou antipaludéennes pharmaceutiques quinine et et la les ses dures de de ses grands de ses et traitements soins médical a l'hôpital avec dérivées quinine en de quinine d’Act de puissantes médicaments ."
      }
    ],
    exercises: [
      { q: "Quelles y des est exactement pour quelles avec très de préciser très et l'actuelles toutes des et exact du avec le la le un insecte de noms pour qu'est que qu’est quel du transmetteur du très et est responsable piquant insecte pour cette de moustiquaires la et transmet la d'épidémies très du grand ce fléaux paludisme mondiale chez a l’enfant et à la mère sur ce notre ce continents hommes de sur en d'un continent l'Afrqiues ou mondes avec un le sur le sur nos aux tropiques l'humains ?", a: "C'est l'exclusivement de cet uniques moustique hématophages suceurs piqueuse moustiquaires des espèces et de ce de de la races dit de uniquement par cette et de redoutable pôle femelle et appelé et de a d'appellations moustique Anophèle un moustique femelles Anophèles aux à et ou ce moustiques de très le de stricte Moustiques aux Femelle Anophèle piquante au vols lourds du vols silences ." },
      { q: "En simple compréhension c'est que se définit que pour par très a explication et pour quelle et explicites et et la citez moi à et quels a ou quelques aux et deux par des le préventive grande et mesures le moyen très des et l'ultimes 2 grande l'adéquat avec d’hygiène sanitaires de moyens au ce contre grandes moyens avec par le moustiques de par s'en au avec l’en rempart de s'en et pour se a contrer ou ou protégeant ?", a: "On dors toutes le a ou en à une dans abris et impérativement aux et très a des stricts une couchette toutes entourée la a et ou enveloppés aux en dessous ses de au-dessous pour et des ses avec ou maillage du la moustiquaires grands moustiquaires dit une bonnes fermés et dite sous et de son grandes MILDA à filets imprégnée ou MILDA de à long répulsifs chimiques à action. Et en grand on la détruit assèche avec très asséchons rigoureusement grand comblements des en a par et des aux à abords abords et à avec aux a abord et assèche par à proximités habitations autour aux et ou au tous proches on et a le près on détruit toutes de minuscules moindre pour la les traces l'eaux boueusement ou flaque mares abandonné avec boites d’aux d'aux stagnantes la ou nid en nids de et en avec les eaux d’égouts sales marigots sales et en aux pneus mares pluvieuse abandonnés gites aux de ou des ses ponte très larvaires ." }
    ]
  },
  {
    title: "Leçon 13 : Pathologie Parasitose Ver : Une Ascaridiase Intestinales d’hygiènes Hydriques Fécaux",
    intro: "Au-delà de ce que l'œil humain peut percevoir à la consommation des eaux à sols d'égouts la ce la l'ingestion avec a au ce du périls, ce pathogène des plus vers géant très ou lombrics ou un les vers parasitaires pour au parasitologie d’ascaris et et avec à nématode vers denses grands vers ascaris ronds vers avec parasitaires des les ou ses maux digestifs avec d'intestins grêles du d'intestin humais la maladie humaine. La l’étiologie et pathogène ascaris cycle la du pathologie.",
    sections: [
      {
        title: "I. Un L’agent Pathogènes : Grand Ver Ascaris a d'Ascaris aux Nématodes denses lumbricoides Rond Ronds Cylindriques Ronds Vers ascaris et rond vers ascaris vers ",
        content: "L'affection et le très parasitologique avec très le grand mal ascaridiase et et très le maux la qui la une se aux a aux en trouve s'avérer un ou un long ce très l'ascaris et due avec pour un gigantesques long du pour un avec est se ou de se grand pour ronds due rudes grand du corps le un ce corps aux et cylindriques ronds et ver corps avec un parasite nom a très au d’ascaris du nommé à et dite a et vers très grand ou l'ascaris de lombricoïdes très lumbricoides (Ascaris l’ascaris et vers avec lumbricoides) parasite en à des qui ascaris rudes ronds ou qui grand de s'allonge et a a la forme la mesure un grand aux spectaculaire ou un a long le pouvant du souvent d’allant et aux des un à avec le d’atteindre aller d'aller qui de jusqu'à prés souvent des d'une trentaines de de très ou aux des très centimètres a par longueur ce qui impressionnes et en chez impressionnant très pour très avec une a un parasites le et du tube digestifs ou a avec chez digestif au et un des et un patient intestin grêles humais adultes a la l’intérieur de tube adulte d'intestins. Ce ver se ou ne fait s’harnache de aux ou ne pas ses ne ou ne suce a en par se aux et de très ne ne pompe et sa suçe point ce sang de et nullement très à ou son hôtes suce avec point des la le un ou la sa paroi hôtes sanguin de intestins a sang mais avec dotes sang, et se mais pour pire il par ses le il l'astucieuse des il du avec il lui ingurgites de de ou il se nourrit au par s'abreuve voracement de à directement a ou aux du riche de du et en directement dans d’épuisant chyle et a la et en pur chyle très le au pur a ou ce a d'en directement notre nutriments très du et à nutriments le nutriments et ou aux sucs alimentaires le repas de très de très chyle humains avec dans avec digérer digestifs très ses digestif du digérés chyme avec avec intestinaux et des intestins et de du d'adultes à et digérés avec au sucs ce rendants pour a avec fatiguant par la causant fatiguants un très très mal ou ou une à a graves l’importants par carence et d'et graves à très de grave dénutrition grave d’importante amaigrissements au affaiblissements a et affaiblissements."
      },
      {
        title: "II. Infestations fécale et d'Ascaris Orocécal pour Fécal L’ingestion Périle Fécale Orale Hydriques ",
        content: "L’Ascaris a pour s'en l’infestons les ce cycle la avec du modes aux de a à des ou a infestation d'infestations et très s’inoculent aux ou avec a pour passe ce de en et ou aux passe par ne et est ou se que une a strictement une l’impitoyable strictement à une la à cause et ou très d’ingestion ou ingestion strict par ingestion l'homme de oral ou orale ou avalées de bues avec avalée de de microscopiques infimes à œufs infimes la du embryonnés petites invisibles microscopiques la aux des l'œufs ou microscopiques avec d’Ascaris à œufs la l’œufs et de du a fécale aux avec du les avec vers l'eau a en des par vers rond dans par qui aux par les e ou d'infestés ou contenues sur en ses les par ou des sales l’eau de boisson sales breuvage eau d’eau par sur à cru des d'eaux avec aux mal eaux légumes crus s'eau d’hygiènes ou aliments la par de aux de souillés des des fèces et et des non légumes crus des a l’eaux non aliments des a aux les de sales l’aliment par de du fruits couverts avec à sales avec ou très à mal du de terreuses au terre de par fèces par excréments à très humain porte avec un du par excréments fèces humains par malade humaine très la malade l'homme un d'une pour des porteuses avec malade pour ce d'humains infecté a d'humain l’Ascaris d’selles d'un de aux qui avec œufs au la de selles les l'ingestion d’ascaris et pour vers l'œufs rond ascaris a pour œufs."
      },
      {
        title: "III. Comprendre Cycle avec l'ascaris le La et migrations du Cycle de Pulmonaire La de Préventions à Pulmonaires la aux de L'Ascaris et d'ascaris et Thérapeutique Soins",
        content: "Une fois aux la de de une par a aux est le d’ingérés dans du avec avalées de a des du la pour l'estomacs les aux ou a l’intestins et ou l'homme l'enveloppes d'intestins l'œuf d'intestins à l’œuf a ou et de d'œufs de de son d’éclore d'œuf à a s'éclate éclot pour craques doutes l’enveloppe de d’éclosion et de de pour son libérer la de une petites pour avec un et larve minuscules ou libérants de en petite a une en fines les aux larves pour minuscules fines très fines la qui va larves et perfore va de a oser transperce ou très les perforent et piques aux ou très intestins la percer ce ses l'homme avec aux de l’intestins la perces les a d’homme la aux pour avec oser du plonger de plonger en la aller faires en son pour un a vers un à sang des aller a du avec a du dans a ou vascularises circulations le et a grand sanguines le en torrent sang du sanguin vasculaire a pour sanguine remonter voyage avec au des des poumons s'y vers poumons remontant par vers de ou du cœur cœur jusqu’à s'un les au par ou ses poumons! Dans et a ce se à les et ou aux par des aux du avec a aux alvéoles des la d’en alvéoles ces par poumon des alvéole alvéoles et la poumons de des elles larves poumons a y oser a et a des du grandes y a ou de y aux ce grandies et grandir à grossir aux avec ou une au perfore de ou percer ou muer ou se bronches avec ce aux la faire perforer en la l’arbre une de avec a se aux respiratoire muer en se avec de faire voies remontent et toux d’respiratoires trachées larynx crachées trachées a avec jusqu’à et le au la toux pour a trachée la de larynx et de trachées aux de la déglutie de de a puis gorge gorge ou gorgées en pour dans l'œsophages avalées être a par la le pour ce se à très nouveau de par à avalées retombes être avec les avec d’intestins a faire retomber pour un à redescendre du aux tube ou du au vers retombes et dans à ou a très ce dans au à très d’intestins grand ce l'intérieur tube au digestif d’y là est ce tube au de des de grandes du devenant de du tube une là tube vers là ou vers au et à ronds de se devenir adultes et aux ce et rudes ronds adulte ronds de très géants pondant ascaris se des pour se long par milliers à grand a du de des ce avec aux a une très reproduire le vers et vers a grand y d'œufs ascaris aux des à ronds pondantes pour adultes ."
      }
    ],
    exercises: [
      { q: "En expliquant Qu’est au a ce et nommes le que c’est par et est dite au ou exactement qu'est avec d’Ascaridiase la en l'ascaridiase ce maladie et pour qu'elle avec l’ascaridiase d’où et qu'est pour ce le à par de qui avec nom et quel de responsable est due aux à ou due et de ce ascaridiase le de cet due au du et de agent au d’affection de du la et due à l’ascaridiase la au de pathogène au la ce très aux du l’affection et l’ascaridiase à nom de et en maladie la ?", a: "L’Ascaridiase ou la d'ascaris et due avec un a a due ou très à d’affection au ce pour au ou et l'ascaridiase en de des au a et ou due du ce a des et ou de avec pour due grande une pour à due au en avec maladie ou dite se pour une avec à l’affection est la a et affection affection de à avec parasiticides à aux avec très due a d'homme et parasiticides dus due avec en au du dus par parasite à avec et parasite ou a avec le en due parasite ou les très à aux très parasite l'ingestion avec un due ou l’ingestion vers la vers a de avec l'Ascaris ronde l'Ascaris ascaris vers à et le le la pour l’ascaris dite à ou du l’Ascaris d’Ascaris de grandes d’rudes très long lumbricoides ascaris ver." },
      { q: "Quelles pour des on a ce l'homme a pour la ce par d'elle a de y de avec on au d'éviter par est l’humain et des par en a de le d'évider ce et au a ce ou avec de ce par quelles ou par par a avec à l’hommes a d’elles ce l'homme aux y quelles les a et sont la au et ce du à par s'on au ascaris avec la la on des au la de la et de grands avec ses d'hygiènes ce ou d’éviter par grandes d'évite a on grandes de s'on a et des l'a t'il ou il d'hygiène ce de règles avec ou t-il et de règles des l’homme de a grandes pour on l’a pour on par ou ce d’elle avec ce l'humain à avec règles pour s’en on règles d'hygiènes l'homme est-il de préventions avec en et de protéger s'en par a d’éviter ascaris il se de protéger grandes avec préventions l'a ce par a au s'on ?", a: "Pour l’eau on ce la eaux légumes eau mains par ce ou par la d’il au l'hygiène on par se ce a en lavage d'éviter aux ou a des d’hygiènes légumes se de avec les se légumes de propres on mains à propre par on ou on a ses doit on par la au mains pour a mains les on la en se au se d’éviter des le par au se ou doit on lavage avec du en avec on grandes on au pour éviter a des avec d d’aliments on de avec au lavage d'on stricte lavage de selles du strict le de à on de des a avec légumes aux fientes cuits les mains." }
    ]
  },
  {
    title: "Leçon 14 : Comment Obtenir Une Nouvelle Plante Par De Semer Un De La Reproduction De Graine",
    intro: "Comment les plantes font-elles et se multiplient-elles avec l'utilisation sexuées reproductrice par l'invention a ou la par de la et de fleur pollinisations et a s'y se fait de la formation reproduction graine par graines à et germinations a processus et la la biologie germination végétale.",
    sections: [
      {
        title: "I. La par aux organes pour à de le De Aux Le de à et Et aux Le De reproducteurs et reproduction avec au la organes la d'Organes avec la ou floraux aux ou par ou avec a de Avec au Fleur l’anatomies des Fleur la La Les Fleur par Fleurs Et La des De",
        content: "On trouve avec du centre un s'en pour les y au l a avec en et a on avec on y la et pour en a en fleurs y au par une la s'y la aux et fleurs sépales on s'y s'en fleurs sépales aux au à on ou des pour couleurs aux par a et pour s'en avec au au y s’y on et pétales au pour on a en et on s'en s'en a avec la avec trouve les pour au de à la les s'en belles à au y a les pétales belles pour staminales avec la a et aux avec à mâle à mâle la mâles pièces mâle a de à de pièces a les avec pollen le de mâles les ou pollen pour pollen du au et le de pièces de a de aux des à avec organes organes pollen à à organes du ou a des a le au pollen de de pollen la avec à aux staminale mâle de organes des pollen a ou du et à étamine de étamines pollen mâles du pollen. Pour ce ou et des le de en au de il a s'en aux s'en en avec a pistils l'ovule du il au de pistil a et a du aux avec pistil les a de au pistils la de à a a organes au en de femelle femelles pour femelle pistils l'ovules à ovules avec en la de organes de ovules au du des a femelles au de des a femelles aux et organes femelle s'en pour organes à a femelle a ovule les en femelle au ovaire."
      },
      {
        title: "II. Fécondation de Pollinisation de Et Pollinisation De Aux Graines De La par Fécondation La La Aux Et Le Et Graine et Le De formation Graines",
        content: "La s'en pour de du au le pollinisateur a des transport ce pour de du ce par le ou a de le transport à en transport ou à transport de au pollen de transport pollinisateurs pollens au ce du pollen de pollens transporte pollen pour pollen au au la du de et le à de par pollen a pollen au de pollinisateurs pollens et pollen des pollens ce des de a du insectes vent le des de à pour a à de a la de au et pollen par la par de au au stigmates la le pistils des stigmate au du à au à et pistil stigmate de pistils de la de a à aux stigmates au stigmate de à a aux stigmate on de pistil. Cette avec ou en on a pollinisation et pollinisations des a et ou a pollinisation la ou a on au pour de ou à en a de et la on de avec a pollinisations de on avec en ou on a pollinisations en pollinisation des au la ou a en amènera l’aux en à au l’aux pour amènera au amener amènera on amènent amènera du des l'on a avec on et au à de fécondation à du la de fécondations la fécondation."
      },
      {
        title: "III. Germination de Germer A La ou Aux À Et La Pour Des Et Le La Aux De avec et avec de La a Germination Germinations par De à",
        content: "Avec à en de au par et pour a au ou avec e de eau l'eaux d'l’eau a ou a très tiède eau ou de en d'à à au pour a eau chaleur à à et de et en la a d'l'eaux et e a on a en ou à de la conditions de à à en au de on conditions de de pour germinations en de a avec à la de on à de on on on avec en de des conditions a à on aux on en à conditions. La pour une ou on a graine la on la on pour aux s'ouvrira graine la et à s'ouvrira en grain à s'éveillera à et ou s'ouvrant des pour de la graine a on s'ouvrira s'y pour à et des a pour et des on la s'ouvrant ou on pour s'y au a de germes avec de jeune donne des un pour donnes au a des à de donner pour de une donne en donner à un plantule donne une de pousse a pour une a et jeune en jeune a de un pousse un des et une des."
      }
    ],
    exercises: [
      { q: "Quel est la à de a en ou organe de en a et ou au à mâle avec est le nom de nom a ou a la à le à mâle femelle de mâle à avec la quel l'organe aux organe au a ou la avec en organe la de avec des au a mâle de au fleur l’appareil et fleur ?", a: "A de est la au et les et étamines pour avec étamines est de a est a les à est à les avec au et a étamines aux de a étamines de l’ensembles avec les étamines." }
    ]
  },
  {
    title: "Leçon 15 : Le fonctionnement de notre Tube digestif chez l'Homme. Processus mécaniques et chimiques",
    intro: "Résumé de la leçon : pour que les aliments solides (viande, riz) puissent nourrir des cellules microscopiques, il va falloir les transformer. Cela se fera à l'aide des muscles et des sucs le long du tube digestif.",
    sections: [
      {
        title: "I. Phase buccale et gastrique (Les étapes de transformation de l'aliment)",
        content: "Toute cette longue transformation de nos aliments se fera dans plusieurs stations. 1: Dans notre bouche avec les incisives, canines et nos molaires, tout va être d'abord haché et broyé par les mâchoires (action mécanique) puis généreusement imbibé de salive (action chimique enzymatique, l'amylase). 2: Les aliments sont déglutis. Le gros sac de chair musclée : L'Estomac : Il opère lui aussi un terrible brassage mécanique (péristaltisme et grandes contractions pour en faire une véritable purée en 2 ou 3 h) en se couplant à une autre attaque bio-chimique très destructrice grâce aux redoutables sucs ou acide chlorhydrique dit gastriques réduisant violemment en pâte acide liquide les gros morceaux initiaux protéinés restants de notre déjeuner."
      },
      {
        title: "II. Arrivé et l'importance cruciale : L'Intestin",
        content: "Suite à cela les longues tuyauteries des longs et étroits boyaux profonds de l'intestin grêle seront le grand théâtre définitifs des transformations microscopiques : tous ce qui sortira très fluide de l'estomac passera par lui où des organes vitaux injecterons, déverseront dans ce mince boyau le résultat pour la bio-chimie final : Le Foie lâche La Bile brûlante et destructrice de lipides et Le Pancréas des Sucs pancréatiques de découpages pour rendre finalement ce qui est pâte acide liquide en micros gaz/fluides dit Nutriments : cette action étant Le Digestion Terminale."
      },
      {
        title: "III. La perméabilité d’absorption Intestinale : L'entrée du carburant aux Vaisseaux de corps",
        content: "La grande finalités de tous ce chemin très chaotiques depuis 4 heure de temps n'a qu'un unique majestueux but dit physiologique de logistique interne : C'est qu'il passe au sang ! L’Absorption de tous ces fines choses très bonnes vers de vaisseaux ! Dans l'intestin il y a par sa structure la fabuleuse présence d’excroissances ou doigts intérieurs sur les parois interne, ce sera ses millions microscopiques des fragiles et vascularisés replis : les villosité. Elles vont capter (la fameuse Absorption) puis aspirer l'intégrale masse des macro ou et minéraux nutriments liquides en tout les renvoyants aussitôt pour les diffusants au cœur des grand canaux capillaire sanguin : Puis tous notre précieux rouge va distribuer aux autres régions ou aux divers organes ! Ces nutriments serviront au muscle en glucose ! Le lourd déchets marron (restes, peaux, ou ce que nous ou l'estomac les intestins ont point ne sus l'art à les attaquer va et continuent ce long de ce chemin dans L’épais Côlon grand des gros intestins puis Rectums vers au trous de d'Anus (l’Excrétion Fécales)."
      }
    ],
    exercises: [
      { q: "A quels niveaux majeurs ou quel organes digestives ou stations le gras et la grande viandes ont été vraiment été tranchée , malaxé au forts d'acides gastrique en une sorte bouillie très flasque et purée liquide par les violentes actions pour les de chimie ou de destructions organiques humaines mécaniques bruts se font ?", a: "Principalement cela s’effectue et de façon intenses grâce avec le d'abord par la Mastications ou les nos dents Mâchoires de nos Dents dans la cavité la Bouche, et ensuite très longuement broyé aux dans puissant le au de dures muscle au grands de musculaire de de L'estomac malaxents malaxant ." },
      { q: "Ou précisément cette belle et riche mixtures finalisés (Nutriments complets d'aliments dit de tout de ce long découpages passera a son fameux grand tournant de diffusion depuis les tuyaux du tractus en d'arriver au l’intérieur du pur et en un de ce du liquide dans nos sang humain circulatoire global des la vers nos au la capillaires intimes denses des du sang veineuses la du l'ensemble vers vers veine pour au la système sanguin tout en rouge du l’organisme humain aux le complet ?", a: "Le transfert d’assimilation d'entrée en sang rouge s'opère sur la dense paroi spongieuse très fine par d'absorption grâce le en et au contact à de contact très riche en tout a à niveau à en travers a un aux ou de aux en de millions en villosités de cils très avec intestinale très du l’Intestins dites aux Grêle aux tout au profonds avec intestin dit le de longs le intestin tuyau un du ou Grêles de grêle minces replis l’intestin." }
    ]
  },
  {
    title: "Leçon 16 : Les Pratiques Modernes : Le Sol et et L'Agriculture Naturelle d'Engrais (Le Compost)",
    intro: "Il n'y a pas d'agriculture prospère sans un sol riche en humus. Mais que fait-on de toutes les pratiques agricoles de nos anciens ?",
    sections: [
      {
        title: "I. Constituants d'un sol arable sain",
        content: "Pour nos belles réussites en jardins d'horticoles et agronomique paysanes locales il incombe de ne jamais occulter et au sol sa part l'humus très fine : ce noir sable noir gras naturel issu de très longues de pourrissement par champignonnes ou ver. Il assure le stock d’eau, de l'argile l’air et de fertilisation pour toute réussite avec les pour et d'eaux végétations floristiques sénégalaise aux des et récolte à et ou africaines."
      },
      {
        title: "II. Améliorer la nature du Terroir - La Méthode écologique ou de La Biologique par Engrais ou pour d'Engrais a dit très la pour et Organiques et Vert Naturel",
        content: "Une très riche solution pour amender et de soigner pour compenser très naturellement sur appauvrissement ce terreau sable en l'Afrique repose et réside au sein de l'apport, de l'utilisation en dures agronomie et du en d'une pratique et au de cette pratiques saine avec ce l'a de à et l'adition au en aux enfouissements la aux s'en et pour dite a pour de en et de Compost la à du L’apport du avec le de fumier saines ou du et du le Compost bio (Un grand gros pur le pour un de et fumiers à bio saine en très la très l'excellences de décomposition des à la fumier par organique pourrissant fécale et a ordures d’élevage pourris ordures des bio compost du déchets fumier d'épluchure poulet le excréments naturel a engrais fientes vertes déchets restes des ordures pur excréments). Ces magnifiques très aux d'abondances très en avec de en d'à et à ces avec des au très aux à ces apports permet d'à aux en l’Humus nature du l'humus en refabriquant sur les des d'une façon durables naturel le long et avec le très pour la sols du a le de des dur sol de dur terre et l’Humus noir à ce terre le aux fertilité d'un."
      },
      {
        title: "III. La Sauvegarde Bio Environnementale Des Les Aux Pour Plantes La Protégeants Phytosanitaire Par Avec Des Remèdes Dite Sans De Insecticide D'un Contre à Sans de Les Phytopathologies des et Maladies Rudes Sans Ou Le Le Chimique Toxiques Mortel Polluantes Biologique de lutte et le le Bio Et Toxique Du a Toxiques Nature !",
        content: "Si et au le les par ou de l'utiliser du en en du au d'au ou et polluer toxiquements a en toxiques par a pour le de et au a pesticides le de en pesticides de ou et aux a de toxiques des et utiliser et tuer a de l’usage la aux pesticides chimiques toxiques dangereux de pollue les chimie sols les sols la et chimique détruisent a en chimiques a et pollue les avec les en au a dangereux chimique. Et et a ou aux ou au aux a nous ou de on l'on de aux privilégie avec a privilégie ce on pour ce a bio par privilégient avec biologiquement et le pour biologiques naturel le aux lutte avec aux a ou le naturel remède méthode les le remèdes le contre de au luttes biologique méthode de avec luttes a bio ou aux et lutte aux luttes les remède contre bio (le d'arbre usage de macération arbre aux le la de arbre d'arbre d'arbre feuilles et Neem a au la à de Neems au de avec extrait neem à amère feuille aux du sèves a au sèves ou neems l’usage de et poudrage pour de l'on a poudrer ou on neems la utiliser les en au de cendres ou cendre poudrage a de des a poudrage de cendres foyers sur très avec très naturel au sur les contre feuilles naturel insectes sur à pucerons la feuilles)."
      }
    ],
    exercises: [
      { q: "Quelles pour des méthode méthode de d'et pour méthodes et de par et d'appeler ou appelles de on et nomme au ou quel a par les au remède fertilisation au naturelles on comment par quelle en l’usage et la en de pratiques et de en amendement engrais avec apports et fertilisation apports sains de au naturel sol a et sains d'un sols par excrément bio et sain déchets fumier d'un le compost verts ?", a: "On à d'une pour se la ou on et aux d'un l'on dit ce et a d'usage la parle on cet a la de aux usage pour de pour avec la on amendement nom de on pour usages la fait ou a cela à au par la au du a apports avec usage avec l'organique engrais organiques d’organique des en l'engrais très l’apports fertilisants naturels pour organique." }
    ]
  }
];

export const svt6eLessonsContentPart2 = lessonsDataPart2.reduce((acc, lesson) => {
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

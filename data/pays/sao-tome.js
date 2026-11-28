HISTOIRE.ajouterPays({
  id: 'sao-tome',
  nom: 'São Tomé-et-Príncipe',
  region: 'afrique-centrale',
  accroche: "Deux îles désertes devenues laboratoire de la plantation sucrière esclavagiste, puis premier producteur mondial de cacao grâce au travail forcé, avant une indépendance pacifique et une démocratie fragile.",
  intro: "Inhabitées jusqu'à l'arrivée des Portugais vers 1470, les îles de São Tomé et de Príncipe deviennent au XVIe siècle le premier grand centre de production sucrière fondé sur l'esclavage africain, un modèle repris ensuite au Brésil et aux Antilles. Au début du XXe siècle, l'archipel est le premier producteur mondial de cacao, grâce à des travailleurs sous contrat soumis à un régime proche de l'esclavage. Indépendant depuis 1975, multipartite depuis 1991, le pays est l'un des plus petits États d'Afrique.",
  sources: "Gerhard Seibert, Comrades, Clients and Cousins ; Catherine Higgs, Chocolate Islands ; Isabel Castro Henriques, São Tomé e Príncipe : a invenção de uma sociedade ; rapports de la mission d'observation électorale de l'Union européenne.",
  phases: [
    {
      titre: "Des îles volcaniques sans habitants",
      debut: 1, fin: 1470,
      chapo: "Les deux îles, couvertes de forêts tropicales, ne sont pas habitées avant l'arrivée des Européens.",
      recit: [
        "São Tomé et Príncipe sont des îles volcaniques du golfe de Guinée, situées à environ 250 kilomètres des côtes du Gabon. Elles abritent une biodiversité remarquable, avec de nombreuses espèces d'oiseaux et de plantes qu'on ne trouve nulle part ailleurs.",
        "Rien n'indique une présence humaine permanente avant le XVe siècle. Les courants et l'éloignement de la côte ont sans doute découragé les navigateurs africains."
      ],
      consensus: [
        "Les îles étaient inhabitées avant l'arrivée des Portugais.",
        "Elles ont une flore et une faune très riches en espèces endémiques.",
        "Leur origine est volcanique."
      ],
      debats: [
        {
          question: "Les Angolares étaient-ils là avant les Portugais ?",
          positions: [
            { titre: "Des naufragés anciens", texte: "Une tradition affirme que les Angolares descendent d'Africains naufragés au XVIe siècle, voire avant l'arrivée des Portugais.", qui: "Tradition orale" },
            { titre: "Des esclaves marrons", texte: "Les Angolares descendent plutôt d'esclaves enfuis dans les forêts du sud de l'île après la colonisation.", qui: "Gerhard Seibert, la plupart des historiens" }
          ],
          etat: "L'hypothèse des marrons est la plus solide ; aucune preuve d'une présence antérieure n'a été trouvée."
        }
      ],
      moinsConnu: "Le pic Cão Grande, une aiguille volcanique de plus de 300 mètres qui jaillit de la forêt, est l'une des formations géologiques les plus spectaculaires d'Afrique.",
      evenements: [
        { annee: 1400, titre: "Îles encore inhabitées", lieu: [0.33, 6.73] }
      ]
    },
    {
      titre: "Le premier empire du sucre",
      debut: 1470, fin: 1640,
      chapo: "Les Portugais découvrent les îles vers 1470 et y créent le premier grand système de plantation sucrière fondé sur l'esclavage africain.",
      recit: [
        "Des navigateurs portugais atteignent les îles vers 1470-1471. La colonisation commence en 1493 avec Álvaro de Caminha, qui amène des colons, des condamnés et environ deux mille enfants juifs arrachés à leurs familles au Portugal. Les colons épousent des femmes africaines, et une société métisse se forme.",
        "Au XVIe siècle, des milliers d'esclaves venus du Bénin, du Congo et d'Angola travaillent dans les moulins à sucre. L'île devient aussi un entrepôt de la traite vers le Brésil. En 1595, l'esclave Amador mène une grande révolte. La concurrence brésilienne fait ensuite décliner le sucre."
      ],
      consensus: [
        "São Tomé a été un modèle pour les plantations esclavagistes des Amériques.",
        "La révolte d'Amador en 1595 a fortement ébranlé la colonie.",
        "L'île a servi d'entrepôt pour la traite atlantique."
      ],
      debats: [
        {
          question: "São Tomé est-il le « laboratoire » de l'économie de plantation atlantique ?",
          positions: [
            { titre: "Un prototype", texte: "Grandes plantations, esclaves africains et sucre pour l'Europe : São Tomé a réuni pour la première fois les éléments du système repris au Brésil et aux Antilles.", qui: "Philip Curtin, de nombreux historiens de l'Atlantique" },
            { titre: "Une étape parmi d'autres", texte: "Madère et les Canaries avaient déjà associé sucre et esclavage, et São Tomé avait ses particularités, comme une élite métisse puissante.", qui: "Historiens de l'Atlantique ibérique" }
          ],
          etat: "Le rôle pionnier de São Tomé est reconnu, dans une chaîne qui part de la Méditerranée et des îles atlantiques."
        }
      ],
      moinsConnu: "Amador, chef de la révolte de 1595, est aujourd'hui un héros national ; son portrait figure sur les billets de banque et le 4 janvier lui est consacré.",
      evenements: [
        { annee: 1471, titre: "Arrivée des navigateurs portugais", lieu: [0.33, 6.73] },
        { annee: 1493, titre: "Colonisation et déportation d'enfants juifs", lieu: [0.34, 6.73] },
        { annee: 1530, titre: "Apogée du sucre", lieu: [0.3, 6.6] },
        { annee: 1595, titre: "Révolte d'Amador", lieu: [0.34, 6.73] }
      ]
    },
    {
      titre: "Entrepôt de la traite et déclin",
      debut: 1640, fin: 1850,
      chapo: "Le sucre décline. L'archipel vit de la traite et du ravitaillement des navires, tandis que les forros, descendants d'esclaves affranchis, dominent la société.",
      recit: [
        "Après le déclin du sucre, beaucoup de colons partent pour le Brésil. L'île sert surtout d'escale pour les navires négriers qui y prennent de l'eau et des vivres. Les Néerlandais occupent brièvement São Tomé au XVIIe siècle.",
        "La population libre, métisse ou d'origine africaine, appelée forros, contrôle une grande partie des terres. Les Angolares vivent indépendants dans le sud. La capitale est transférée à Santo António, sur Príncipe, de 1753 à 1852."
      ],
      consensus: [
        "La société insulaire a été dominée par des élites créoles après le départ des colons.",
        "L'archipel est resté lié à la traite jusqu'au XIXe siècle.",
        "Les Angolares formaient une communauté distincte."
      ],
      debats: [
        {
          question: "Une période de décadence ?",
          positions: [
            { titre: "Une décadence", texte: "Après le sucre, l'archipel aurait sombré dans l'abandon et la pauvreté.", qui: "Récits coloniaux portugais" },
            { titre: "Une société créole autonome", texte: "Cette période a vu l'affirmation d'une élite locale et d'une culture créole originale, avec ses langues et ses fêtes.", qui: "Isabel Castro Henriques, Gerhard Seibert" }
          ],
          etat: "Les historiens actuels insistent sur la formation de la société créole plutôt que sur le déclin."
        }
      ],
      moinsConnu: "Le Tchiloli, théâtre populaire de São Tomé, met en scène depuis des siècles une tragédie de l'époque de Charlemagne, adaptée aux réalités locales.",
      evenements: [
        { annee: 1641, titre: "Occupation néerlandaise", lieu: [0.34, 6.73] },
        { annee: 1753, titre: "Capitale transférée à Príncipe", lieu: [1.64, 7.42] }
      ]
    },
    {
      titre: "Les îles du chocolat",
      debut: 1850, fin: 1975,
      chapo: "Le café puis le cacao font la fortune des grandes plantations, les roças. Des travailleurs sous contrat venus d'Angola et du Mozambique y vivent dans des conditions proches de l'esclavage.",
      recit: [
        "À partir du milieu du XIXe siècle, des Portugais créent d'immenses plantations de café et de cacao. Vers 1908, São Tomé devient le premier producteur mondial de cacao. Comme les forros refusent ce travail, les planteurs font venir des serviçais, travailleurs sous contrat d'Angola, du Mozambique et du Cap-Vert, qui ne peuvent presque jamais rentrer chez eux.",
        "Une campagne britannique dénonce ce « cacao esclave », et Cadbury cesse ses achats en 1909. En 1953, le gouverneur Carlos Gorgulho fait massacrer des centaines de forros accusés de complot à Batepá. Le Mouvement de libération s'organise en exil au Gabon."
      ],
      consensus: [
        "São Tomé était le premier producteur mondial de cacao vers 1908.",
        "Le travail des serviçais relevait du travail forcé.",
        "Le massacre de Batepá en 1953 est un événement fondateur du nationalisme."
      ],
      debats: [
        {
          question: "Combien de victimes a fait le massacre de Batepá ?",
          positions: [
            { titre: "Plus d'un millier", texte: "La mémoire nationale parle de plus de mille morts, tués, torturés ou morts en détention.", qui: "Mémoire nationale" },
            { titre: "Plusieurs dizaines à quelques centaines", texte: "Les documents disponibles ne permettent pas de confirmer un tel chiffre ; les estimations des historiens sont plus basses, mais incertaines.", qui: "Gerhard Seibert, autres historiens" }
          ],
          etat: "La réalité du massacre n'est pas contestée ; son bilan exact reste inconnu."
        }
      ],
      moinsConnu: "Le journaliste britannique Henry Nevinson, après une enquête en Angola et à São Tomé, publia en 1906 « A Modern Slavery », qui déclencha le scandale du cacao.",
      evenements: [
        { annee: 1890, titre: "Essor des roças de cacao", lieu: [0.3, 6.6] },
        { annee: 1908, titre: "Premier producteur mondial de cacao", lieu: [0.34, 6.73] },
        { annee: 1909, titre: "Boycott de Cadbury", lieu: [0.34, 6.73] },
        { annee: 1953, titre: "Massacre de Batepá", lieu: [0.3, 6.65] },
        { annee: 1960, titre: "Création du mouvement de libération au Gabon", lieu: [0.39, 9.45] }
      ]
    },
    {
      titre: "Indépendance et démocratie insulaire",
      debut: 1975, fin: 2026,
      chapo: "L'archipel devient indépendant en 1975 sous un parti unique, puis adopte le multipartisme en 1991. Les crises politiques sont fréquentes mais rarement violentes.",
      recit: [
        "L'indépendance est proclamée le 12 juillet 1975, après la révolution des Œillets au Portugal. Manuel Pinto da Costa instaure un parti unique et nationalise les roças, dont la production s'effondre. En 1991, le pays tient ses premières élections libres.",
        "Des tentatives de coup d'État en 1995 et 2003 échouent rapidement. Les espoirs pétroliers restent largement déçus. En 2022, une attaque contre la caserne principale se termine par la mort de quatre suspects en détention. En juillet 2026, le président Carlos Vila Nova est réélu avec 55,88 % des voix."
      ],
      consensus: [
        "Le pays a connu des alternances par les urnes depuis 1991.",
        "La nationalisation des plantations a fait chuter la production de cacao.",
        "L'économie dépend fortement de l'aide extérieure."
      ],
      debats: [
        {
          question: "São Tomé est-il un modèle démocratique ?",
          positions: [
            { titre: "Une démocratie réelle", texte: "Élections libres, alternances régulières et absence de grande violence font du pays l'un des plus démocratiques d'Afrique.", qui: "Observateurs internationaux, classements de démocratie" },
            { titre: "Une démocratie fragile", texte: "Clientélisme, achat de votes, gouvernements instables et l'affaire de 2022 montrent les limites de l'État de droit.", qui: "Gerhard Seibert, société civile" }
          ],
          etat: "Les élections sont jugées libres, mais la participation recule : elle a atteint un plancher historique en 2026."
        }
      ],
      moinsConnu: "Au nord de São Tomé passe l'équateur : un monument marque l'endroit sur l'îlot das Rolas, où l'on peut poser un pied dans chaque hémisphère.",
      evenements: [
        { annee: 1975, titre: "Indépendance", lieu: [0.34, 6.73] },
        { annee: 1991, titre: "Premières élections libres", lieu: [0.34, 6.73] },
        { annee: 2003, titre: "Tentative de coup d'État", lieu: [0.34, 6.73] },
        { annee: 2022, titre: "Attaque de la caserne et morts en détention", lieu: [0.34, 6.73] },
        { annee: 2026, titre: "Réélection de Carlos Vila Nova", lieu: [0.34, 6.73] }
      ]
    }
  ]
});

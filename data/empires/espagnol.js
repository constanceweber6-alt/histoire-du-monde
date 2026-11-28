HISTOIRE.ajouterEmpire({
  id: 'espagnol',
  nom: 'Empire espagnol',
  region: 'europe-sud',
  aire: "Amériques, Philippines, Europe",
  debut: 1492, fin: 1898,
  accroche: "Le premier empire « sur lequel le soleil ne se couche jamais », enrichi par l'argent des Amériques. Il s'épuise en guerres européennes, voit ses colonies américaines s'émanciper et perd ses dernières possessions en 1898.",
  intro: "En 1492, l'année où les Rois catholiques prennent Grenade, Christophe Colomb atteint les Antilles pour la Castille. En quelques décennies, l'Espagne conquiert les empires aztèque et inca et bâtit un empire immense, des Amériques aux Philippines, auquel s'ajoutent sous Charles Quint et Philippe II des territoires européens. L'argent du Potosí et du Mexique finance ses armées. Mais les guerres, les faillites et la rigidité du système l'affaiblissent. Les colonies américaines deviennent indépendantes au début du XIXe siècle, et l'Espagne perd Cuba, Porto Rico et les Philippines en 1898.",
  sources: "John Elliott, Imperial Spain ; Henry Kamen, Spain's Road to Empire ; Geoffrey Parker, The Grand Strategy of Philip II ; Joseph Pérez, L'Espagne de Philippe II ; Carlos Marichal, Bankruptcy of Empire.",
  paysActuels: ['espagne', 'mexique', 'perou', 'colombie', 'argentine', 'chili', 'philippines', 'cuba', 'bolivie', 'venezuela'],
  phases: [
    {
      titre: "Conquêtes et Siècle d'or",
      debut: 1492, fin: 1598,
      chapo: "L'Espagne conquiert les Amériques. Charles Quint puis Philippe II règnent sur un empire mondial, financé par l'argent américain.",
      recit: [
        "Après 1492, les conquistadors soumettent les Antilles, puis l'Empire aztèque en 1521 et l'Empire inca à partir de 1532. Les populations amérindiennes s'effondrent sous l'effet des épidémies, de la guerre et du travail forcé. En 1545, la montagne d'argent du Potosí est découverte.",
        "Charles Quint hérite en 1516 de l'Espagne, des Pays-Bas, de l'Italie du Sud, puis des terres des Habsbourg. Son fils Philippe II ajoute le Portugal et son empire en 1580. Mais les guerres contre la France, les Ottomans, les Pays-Bas révoltés et l'Angleterre coûtent des fortunes : la couronne fait faillite plusieurs fois, et l'Invincible Armada est détruite en 1588."
      ],
      consensus: [
        "L'argent américain a financé la puissance espagnole.",
        "La population amérindienne s'est effondrée au XVIe siècle.",
        "Philippe II a dû déclarer plusieurs faillites."
      ],
      debats: [
        {
          question: "La « légende noire » : réalité ou propagande ?",
          positions: [
            { titre: "Une réalité", texte: "Massacres, esclavage, travail forcé dans les mines : les violences de la conquête sont documentées, notamment par Bartolomé de Las Casas.", qui: "Las Casas, historiens de la conquête" },
            { titre: "Une propagande", texte: "Les ennemis protestants de l'Espagne, anglais et néerlandais, ont exagéré ces crimes pour la discréditer, alors qu'ils commettaient les mêmes.", qui: "Julián Juderías (1914), María Elvira Roca Barea" }
          ],
          etat: "Les historiens reconnaissent la violence de la conquête tout en soulignant l'usage politique de la légende noire ; la plupart des morts sont dues aux épidémies."
        }
      ],
      moinsConnu: "La pièce de huit réaux espagnole, frappée avec l'argent américain, a été la première monnaie mondiale ; elle circulait de la Chine aux États-Unis, où elle a inspiré le dollar.",
      evenements: [
        { annee: 1492, titre: "Prise de Grenade et voyage de Colomb", lieu: [37.18, -3.6] },
        { annee: 1521, titre: "Chute de Tenochtitlan", lieu: [19.43, -99.13] },
        { annee: 1545, titre: "Découverte de l'argent du Potosí", lieu: [-19.58, -65.75] },
        { annee: 1571, titre: "Fondation de Manille", lieu: [14.6, 120.98] },
        { annee: 1588, titre: "Désastre de l'Invincible Armada", lieu: [50.5, -1.0] }
      ],
      acteurs: [
        ["Isabelle la Catholique", "1451-1504", "Reine de Castille"],
        ["Christophe Colomb", "1451-1506", "Navigateur"],
        ["Bartolomé de Las Casas", "1484-1566", "Défenseur des Amérindiens"],
        ["Charles Quint", "1500-1558", "Roi d'Espagne et empereur"],
        ["Philippe II", "1527-1598", "Roi de l'apogée"]
      ]
    },
    {
      titre: "Le long XVIIe siècle et les Bourbons",
      debut: 1598, fin: 1808,
      chapo: "L'Espagne s'épuise dans la guerre de Trente Ans et perd sa prééminence en Europe. Les Bourbons réforment l'empire au XVIIIe siècle.",
      recit: [
        "Au XVIIe siècle, l'Espagne connaît des faillites, des révoltes en Catalogne et au Portugal, qui redevient indépendant en 1640, et des défaites face à la France. Les Provinces-Unies obtiennent leur indépendance en 1648. Le roi Charles II meurt sans héritier en 1700.",
        "La guerre de Succession installe les Bourbons, qui perdent les possessions européennes mais gardent les Amériques. Au XVIIIe siècle, ils réforment l'administration coloniale, augmentent les impôts et réduisent le pouvoir des élites créoles. La révolte de Túpac Amaru II, au Pérou en 1780, est écrasée."
      ],
      consensus: [
        "L'Espagne a perdu sa prééminence européenne au XVIIe siècle.",
        "Les Bourbons ont mené d'importantes réformes au XVIIIe siècle.",
        "Ces réformes ont mécontenté les élites créoles d'Amérique."
      ],
      debats: [
        {
          question: "L'Espagne a-t-elle « décliné » au XVIIe siècle ?",
          positions: [
            { titre: "Un déclin", texte: "Faillites, pertes territoriales, dépopulation et crise économique marquent un recul net de la puissance espagnole.", qui: "Historiographie classique" },
            { titre: "Une résilience", texte: "L'empire a conservé l'essentiel de ses territoires américains pendant deux siècles encore, et l'Amérique espagnole a prospéré.", qui: "Henry Kamen, historiens actuels" }
          ],
          etat: "Les historiens parlent de déclin en Europe, mais d'une remarquable résistance de l'empire américain."
        }
      ],
      moinsConnu: "Le galion de Manille relia pendant deux cent cinquante ans Acapulco aux Philippines, échangeant l'argent américain contre la soie et la porcelaine chinoises.",
      evenements: [
        { annee: 1640, titre: "Révoltes de Catalogne et du Portugal", lieu: [41.39, 2.17] },
        { annee: 1648, titre: "Indépendance des Provinces-Unies", lieu: [52.0, 5.0] },
        { annee: 1700, titre: "Mort de Charles II et succession", lieu: [40.42, -3.7] },
        { annee: 1780, titre: "Révolte de Túpac Amaru II", lieu: [-13.53, -71.97] }
      ],
      acteurs: [
        ["Comte-duc d'Olivares", "1587-1645", "Ministre de Philippe IV"],
        ["Charles II", "1661-1700", "Dernier Habsbourg d'Espagne"],
        ["Charles III", "1716-1788", "Roi réformateur"],
        ["Túpac Amaru II", "1738-1781", "Chef de la révolte du Pérou"]
      ]
    },
    {
      titre: "Indépendances et 1898",
      debut: 1808, fin: 1898,
      chapo: "L'invasion napoléonienne de l'Espagne déclenche les indépendances américaines. En 1898, la guerre contre les États-Unis fait perdre Cuba, Porto Rico et les Philippines.",
      recit: [
        "En 1808, Napoléon place son frère sur le trône d'Espagne. En Amérique, les élites créoles forment des juntes qui gouvernent au nom du roi captif, puis proclament l'indépendance. Simón Bolívar et José de San Martín libèrent l'Amérique du Sud ; en 1824, la bataille d'Ayacucho met fin à la domination espagnole sur le continent.",
        "L'Espagne garde Cuba, Porto Rico et les Philippines. Après des guerres d'indépendance à Cuba, l'explosion du navire américain Maine à La Havane sert de prétexte à la guerre de 1898. En quelques mois, les flottes espagnoles sont détruites, et l'Espagne cède ses dernières colonies."
      ],
      consensus: [
        "L'invasion napoléonienne a déclenché les indépendances américaines.",
        "La bataille d'Ayacucho en 1824 a mis fin à l'empire continental.",
        "La guerre de 1898 a fait perdre à l'Espagne ses dernières grandes colonies."
      ],
      debats: [
        {
          question: "Les indépendances : révolutions populaires ou affaires d'élites ?",
          positions: [
            { titre: "Des révolutions de libération", texte: "Inspirés par les Lumières et la Révolution américaine, les peuples ont rejeté la domination coloniale.", qui: "Historiographies nationales" },
            { titre: "Des affaires d'élites créoles", texte: "Les élites blanches voulaient surtout garder le pouvoir local ; Amérindiens et esclaves ont souvent peu gagné, et certains ont combattu pour le roi.", qui: "John Lynch, historiens sociaux" }
          ],
          etat: "Les historiens soulignent le rôle dominant des élites créoles, sans nier la participation populaire."
        }
      ],
      moinsConnu: "En Espagne, la défaite de 1898 est appelée « le Désastre » ; elle a donné naissance à la « génération de 98 », des écrivains qui se sont interrogés sur la décadence du pays.",
      evenements: [
        { annee: 1808, titre: "Invasion napoléonienne", lieu: [40.42, -3.7] },
        { annee: 1810, titre: "Premières juntes en Amérique", lieu: [-34.6, -58.38] },
        { annee: 1824, titre: "Bataille d'Ayacucho", lieu: [-13.16, -74.22] },
        { annee: 1898, titre: "Guerre hispano-américaine", lieu: [23.13, -82.38] }
      ],
      acteurs: [
        ["Simón Bolívar", "1783-1830", "Libérateur de l'Amérique du Sud"],
        ["José de San Martín", "1778-1850", "Libérateur de l'Argentine, du Chili et du Pérou"],
        ["José Martí", "1853-1895", "Héros de l'indépendance cubaine"],
        ["Emilio Aguinaldo", "1869-1964", "Chef de l'indépendance philippine"]
      ]
    }
  ],
  lecons: [
    {
      titre: "La richesse facile peut affaiblir",
      texte: "L'afflux d'argent américain a provoqué de l'inflation et permis de financer les guerres sans développer l'industrie. L'argent passait par l'Espagne pour finir chez les banquiers et les manufacturiers étrangers.",
      objection: "Cette « malédiction des ressources » est discutée : l'argent a aussi fait de l'Espagne une puissance pendant plus d'un siècle, et d'autres facteurs expliquent le retard industriel."
    },
    {
      titre: "Trop de fronts à la fois",
      texte: "Philippe II combattait en même temps la France, les Ottomans, les Pays-Bas et l'Angleterre. Le coût de ces guerres a entraîné faillites et révoltes.",
      objection: "L'Espagne héritait de ces conflits par sa position et ses territoires dispersés ; elle n'avait pas toujours le choix de les éviter."
    },
    {
      titre: "Écarter les élites locales prépare la rupture",
      texte: "En réservant les postes importants aux Espagnols nés en Europe et en augmentant les impôts, les réformes du XVIIIe siècle ont détaché les élites créoles de la couronne.",
      objection: "Sans l'invasion napoléonienne de 1808, ce mécontentement n'aurait peut-être pas débouché si vite sur l'indépendance."
    }
  ]
});

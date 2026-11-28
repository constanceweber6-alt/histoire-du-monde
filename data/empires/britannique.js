HISTOIRE.ajouterEmpire({
  id: 'britannique',
  nom: 'Empire britannique',
  region: 'europe-ouest',
  aire: "Un quart des terres émergées",
  debut: 1607, fin: 1997,
  accroche: "Le plus grand empire de l'histoire, qui gouvernait vers 1920 près d'un quart de l'humanité. Bâti par le commerce, la marine et des compagnies privées, il se défait en une génération après 1945.",
  intro: "À partir des premières colonies d'Amérique au XVIIe siècle, le Royaume-Uni bâtit un empire mondial grâce à sa flotte, son commerce et des compagnies comme celle des Indes orientales. Il perd ses colonies américaines en 1783, mais conquiert l'Inde, l'Australie, une grande partie de l'Afrique. Au début du XXe siècle, il couvre un quart des terres émergées. Épuisé par deux guerres mondiales, il se décolonise rapidement après 1945. La rétrocession de Hong Kong à la Chine, en 1997, marque symboliquement sa fin. Son bilan reste l'un des débats les plus vifs de l'histoire.",
  sources: "John Darwin, Unfinished Empire ; Niall Ferguson, Empire ; Shashi Tharoor, Inglorious Empire ; Caroline Elkins, Legacy of Violence ; Piers Brendon, The Decline and Fall of the British Empire.",
  paysActuels: ['royaume-uni', 'inde', 'canada', 'australie', 'nigeria', 'kenya', 'afrique-du-sud', 'egypte', 'pakistan', 'etats-unis'],
  phases: [
    {
      titre: "Colonies, sucre et Amérique",
      debut: 1607, fin: 1783,
      chapo: "Les Anglais fondent des colonies en Amérique et aux Antilles, participent massivement à la traite et bâtissent une puissance maritime. Ils perdent les treize colonies en 1783.",
      recit: [
        "La première colonie durable est fondée à Jamestown, en Virginie, en 1607. Les Antilles sucrières, comme la Barbade et la Jamaïque, deviennent très rentables grâce à l'esclavage ; les navires britanniques transportent plus de trois millions d'Africains. La Compagnie des Indes orientales, fondée en 1600, s'installe en Inde.",
        "Victorieux de la France lors de la guerre de Sept Ans, en 1763, le Royaume-Uni domine l'Amérique du Nord et commence à contrôler le Bengale. Mais les impôts imposés aux colons américains provoquent leur révolte. Les États-Unis obtiennent leur indépendance en 1783."
      ],
      consensus: [
        "La traite et l'esclavage ont enrichi une partie de la Grande-Bretagne.",
        "La guerre de Sept Ans a fait du Royaume-Uni la première puissance coloniale.",
        "Les treize colonies ont obtenu leur indépendance en 1783."
      ],
      debats: [
        {
          question: "L'empire a-t-il financé la révolution industrielle ?",
          positions: [
            { titre: "Oui", texte: "Les profits de l'esclavage et du commerce colonial ont fourni des capitaux et des marchés à l'industrie britannique.", qui: "Eric Williams, Kenneth Pomeranz" },
            { titre: "Seulement en partie", texte: "Les profits coloniaux représentaient une faible part de l'investissement total ; l'innovation et le charbon ont compté davantage.", qui: "Patrick O'Brien, autres historiens économistes" }
          ],
          etat: "Le débat est toujours ouvert ; les recherches récentes réévaluent à la hausse le rôle de l'esclavage."
        }
      ],
      moinsConnu: "Lors de l'abolition de l'esclavage en 1833, l'État britannique a emprunté vingt millions de livres pour indemniser les propriétaires d'esclaves ; ce prêt n'a été entièrement remboursé qu'en 2015.",
      evenements: [
        { annee: 1607, titre: "Fondation de Jamestown", lieu: [37.21, -76.78] },
        { annee: 1655, titre: "Conquête de la Jamaïque", lieu: [18.0, -76.8] },
        { annee: 1757, titre: "Bataille de Plassey", lieu: [23.8, 88.25] },
        { annee: 1763, titre: "Victoire dans la guerre de Sept Ans", lieu: [48.85, 2.35] },
        { annee: 1783, titre: "Indépendance des États-Unis", lieu: [48.85, 2.35] }
      ],
      acteurs: [
        ["John Smith", "1580-1631", "Chef de la colonie de Jamestown"],
        ["Robert Clive", "1725-1774", "Officier de la Compagnie des Indes"],
        ["William Pitt l'Ancien", "1708-1778", "Ministre de la guerre de Sept Ans"],
        ["George Washington", "1732-1799", "Chef de la révolte américaine"]
      ]
    },
    {
      titre: "L'apogée victorien",
      debut: 1783, fin: 1914,
      chapo: "Le Royaume-Uni conquiert l'Inde, l'Australie, une grande partie de l'Afrique et domine le commerce mondial. L'empire devient le plus vaste de l'histoire.",
      recit: [
        "Après l'abolition de la traite en 1807 et de l'esclavage en 1833, la Royal Navy domine les mers. La Compagnie des Indes conquiert l'Inde, puis, après la grande révolte de 1857, la Couronne la gouverne directement ; Victoria devient impératrice des Indes en 1876. Les guerres de l'opium ouvrent la Chine au commerce britannique.",
        "Le Canada, l'Australie et la Nouvelle-Zélande reçoivent des colons et deviennent autonomes. Lors du partage de l'Afrique, le Royaume-Uni prend l'Égypte, le Nigeria, le Kenya, l'Afrique australe. La guerre des Boers, de 1899 à 1902, révèle le coût et la brutalité de l'expansion."
      ],
      consensus: [
        "L'empire était le plus vaste de l'histoire au début du XXe siècle.",
        "La Royal Navy dominait les mers au XIXe siècle.",
        "La révolte indienne de 1857 a conduit au gouvernement direct de la Couronne."
      ],
      debats: [
        {
          question: "L'empire a-t-il apporté le développement ?",
          positions: [
            { titre: "Une modernisation", texte: "Chemins de fer, droit, administration, langue anglaise et libre-échange auraient diffusé la modernité dans le monde.", qui: "Niall Ferguson (Empire, 2003)" },
            { titre: "Un appauvrissement", texte: "La part de l'Inde dans l'économie mondiale s'est effondrée sous la domination britannique ; les famines, comme celle du Bengale de 1943, ont été aggravées par les politiques coloniales.", qui: "Shashi Tharoor, Utsa Patnaik, Mike Davis" }
          ],
          etat: "Le bilan économique de l'empire reste l'un des débats historiques les plus polarisés, au Royaume-Uni comme dans les anciennes colonies."
        }
      ],
      moinsConnu: "Pendant la guerre des Boers, les Britanniques ont enfermé des civils boers et africains dans des camps de concentration, où plus de quarante mille personnes sont mortes.",
      evenements: [
        { annee: 1788, titre: "Première colonie en Australie", lieu: [-33.86, 151.21] },
        { annee: 1842, titre: "Première guerre de l'opium et Hong Kong", lieu: [22.3, 114.17] },
        { annee: 1857, titre: "Grande révolte indienne", lieu: [28.66, 77.24] },
        { annee: 1876, titre: "Victoria impératrice des Indes", lieu: [51.5, -0.13] },
        { annee: 1899, titre: "Guerre des Boers", lieu: [-28.5, 26.0] }
      ],
      acteurs: [
        ["Victoria", "1819-1901", "Reine et impératrice des Indes"],
        ["Benjamin Disraeli", "1804-1881", "Premier ministre impérialiste"],
        ["Cecil Rhodes", "1853-1902", "Homme d'affaires et colonisateur en Afrique australe"],
        ["Rani de Jhansi", "vers 1828-1858", "Héroïne de la révolte de 1857"]
      ]
    },
    {
      titre: "Guerres mondiales et décolonisation",
      debut: 1914, fin: 1997,
      chapo: "Les deux guerres mondiales épuisent le Royaume-Uni. L'Inde devient indépendante en 1947, puis l'Afrique et l'Asie suivent. Hong Kong est rendue à la Chine en 1997.",
      recit: [
        "Après 1918, l'empire atteint sa plus grande étendue avec les mandats du Moyen-Orient, mais l'Irlande obtient son indépendance et le nationalisme indien de Gandhi progresse. La Seconde Guerre mondiale ruine le Royaume-Uni, qui dépend des États-Unis.",
        "L'Inde et le Pakistan deviennent indépendants en 1947, dans des partitions sanglantes. La crise de Suez, en 1956, montre que Londres ne peut plus agir sans Washington. La décolonisation de l'Afrique s'accélère après 1957, avec des guerres comme celle des Mau Mau au Kenya. Hong Kong est rétrocédée à la Chine en 1997."
      ],
      consensus: [
        "Les deux guerres mondiales ont épuisé la puissance britannique.",
        "La partition de l'Inde a fait des centaines de milliers de morts.",
        "La crise de Suez a marqué la fin de l'indépendance stratégique britannique."
      ],
      debats: [
        {
          question: "La décolonisation britannique a-t-elle été pacifique ?",
          positions: [
            { titre: "Une sortie ordonnée", texte: "Comparé à la France ou au Portugal, le Royaume-Uni aurait quitté ses colonies de façon négociée et relativement pacifique.", qui: "Récit britannique traditionnel" },
            { titre: "Une violence occultée", texte: "La répression des Mau Mau, l'état d'urgence en Malaisie, la partition de l'Inde et la destruction d'archives montrent une décolonisation souvent violente.", qui: "Caroline Elkins, David Anderson" }
          ],
          etat: "Les archives révélées depuis 2011 ont largement remis en cause le mythe d'une décolonisation pacifique ; en 2013, Londres a indemnisé des victimes kényanes."
        }
      ],
      moinsConnu: "L'« opération Legacy » a conduit les autorités coloniales à détruire ou à rapatrier secrètement des milliers de documents compromettants au moment des indépendances.",
      evenements: [
        { annee: 1922, titre: "Indépendance de l'État libre d'Irlande", lieu: [53.35, -6.26] },
        { annee: 1947, titre: "Indépendance et partition de l'Inde", lieu: [28.61, 77.21] },
        { annee: 1952, titre: "Insurrection des Mau Mau au Kenya", lieu: [-0.42, 36.95] },
        { annee: 1956, titre: "Crise de Suez", lieu: [30.0, 32.55] },
        { annee: 1997, titre: "Rétrocession de Hong Kong", lieu: [22.3, 114.17] }
      ],
      acteurs: [
        ["Winston Churchill", "1874-1965", "Premier ministre, défenseur de l'empire"],
        ["Gandhi", "1869-1948", "Leader de l'indépendance indienne"],
        ["Jawaharlal Nehru", "1889-1964", "Premier chef du gouvernement indien"],
        ["Jomo Kenyatta", "vers 1897-1978", "Père de l'indépendance kényane"],
        ["Harold Macmillan", "1894-1986", "Premier ministre du « vent du changement »"]
      ]
    }
  ],
  lecons: [
    {
      titre: "Un empire bâti par des marchands",
      texte: "L'empire britannique est né de compagnies privées et du commerce bien plus que d'un plan d'État. Cette souplesse a permis une expansion rapide, à faible coût pour le Trésor.",
      objection: "Ces compagnies ont aussi commis des abus considérables, comme la famine du Bengale de 1770 sous la Compagnie des Indes ; l'État a dû finir par prendre le relais."
    },
    {
      titre: "Les guerres mondiales coûtent l'empire",
      texte: "Le Royaume-Uni a gagné les deux guerres mondiales, mais il en est sorti ruiné et dépendant des États-Unis, incapable de garder ses colonies.",
      objection: "Les mouvements nationalistes étaient déjà puissants avant 1939 ; la guerre a accéléré une décolonisation qui aurait eu lieu de toute façon."
    },
    {
      titre: "Savoir partir, ou faire semblant",
      texte: "Le Royaume-Uni a souvent négocié son départ et gardé des liens par le Commonwealth, ce qui a préservé son influence culturelle et économique.",
      objection: "Ce récit d'un départ maîtrisé masque des guerres coloniales et des partitions sanglantes, de l'Inde à la Palestine, dont les conséquences durent encore."
    }
  ]
});

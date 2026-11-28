HISTOIRE.ajouterEmpire({
  id: 'aksoum',
  nom: 'Royaume d\'Aksoum',
  region: 'afrique-est',
  aire: "Éthiopie et Érythrée, sud de l'Arabie",
  debut: 50, fin: 960,
  accroche: "L'une des quatre grandes puissances du monde selon un auteur perse du IIIe siècle, avec ses obélisques géants, sa monnaie d'or et une conversion précoce au christianisme. Elle s'efface lentement quand le commerce de la mer Rouge lui échappe.",
  intro: "Depuis les hauts plateaux du nord de l'Éthiopie, le royaume d'Aksoum contrôle aux premiers siècles de notre ère le commerce entre l'Empire romain, l'Inde et l'Afrique, par le port d'Adulis sur la mer Rouge. Ses rois frappent leur propre monnaie, érigent des stèles monumentales et se convertissent au christianisme au IVe siècle. Aksoum intervient même en Arabie au VIe siècle. Avec l'essor de l'islam et la perte de ses routes commerciales, le royaume décline et disparaît vers le Xe siècle, mais son héritage fonde l'Éthiopie chrétienne.",
  sources: "Stuart Munro-Hay, Aksum : An African Civilisation of Late Antiquity ; David Phillipson, Foundations of an African Civilisation ; Francis Anfray, Les anciens Éthiopiens ; Périple de la mer Érythrée.",
  paysActuels: ['ethiopie', 'erythree', 'yemen', 'soudan'],
  phases: [
    {
      titre: "Une puissance commerciale",
      debut: 50, fin: 330,
      chapo: "Aksoum s'impose comme intermédiaire entre la Méditerranée, l'Arabie et l'Inde. Ses rois exportent ivoire et or, et érigent des stèles géantes.",
      recit: [
        "Au Ier siècle, le Périple de la mer Érythrée, un guide pour marchands grecs, décrit le port d'Adulis et le roi Zoskales. Aksoum exporte ivoire, carapaces de tortue, or et esclaves, et importe tissus, verre et métaux.",
        "À la fin du IIIe siècle, les rois frappent des monnaies d'or, d'argent et de bronze, un privilège rare. Ils font dresser d'immenses stèles funéraires taillées dans un seul bloc de granite. Le prophète perse Mani cite Aksoum parmi les quatre grands royaumes du monde, avec Rome, la Perse et la Chine."
      ],
      consensus: [
        "Aksoum contrôlait une grande partie du commerce de la mer Rouge.",
        "Le royaume frappait sa propre monnaie dès la fin du IIIe siècle.",
        "Les grandes stèles d'Aksoum sont parmi les plus hauts monolithes jamais dressés."
      ],
      debats: [
        {
          question: "Aksoum est-elle née d'influences sud-arabiques ?",
          positions: [
            { titre: "Une origine sud-arabique", texte: "Les inscriptions, l'écriture et certaines divinités montrent l'influence des royaumes du Yémen, d'où seraient venus des colons.", qui: "Historiographie du XXe siècle" },
            { titre: "Un développement africain", texte: "Les influences arabes sont réelles mais limitées ; Aksoum est l'aboutissement de sociétés locales, comme le royaume de Dʿmt, avec ses propres dynamiques.", qui: "David Phillipson, archéologues actuels" }
          ],
          etat: "Les chercheurs insistent aujourd'hui sur l'origine locale d'Aksoum, enrichie par des échanges avec l'Arabie."
        }
      ],
      moinsConnu: "La plus grande stèle d'Aksoum, qui mesurait environ 33 mètres, s'est effondrée et brisée, peut-être dès son érection ; elle gît encore au sol.",
      evenements: [
        { annee: 70, titre: "Le Périple décrit le port d'Adulis", lieu: [15.26, 39.66] },
        { annee: 270, titre: "Premières monnaies aksoumites", lieu: [14.13, 38.72] },
        { annee: 300, titre: "Érection des grandes stèles", lieu: [14.13, 38.72] }
      ],
      acteurs: [
        ["Zoskales", "Ier siècle", "Roi cité par le Périple"],
        ["Endybis", "IIIe siècle", "Premier roi à frapper monnaie"],
        ["Mani", "216-274", "Prophète perse qui cite Aksoum parmi les grands royaumes"]
      ]
    },
    {
      titre: "Le royaume chrétien et l'expédition d'Arabie",
      debut: 330, fin: 570,
      chapo: "Le roi Ézana se convertit au christianisme vers 330. Au VIe siècle, Aksoum envahit le Yémen pour protéger les chrétiens d'Arabie.",
      recit: [
        "Vers 330, le roi Ézana se convertit au christianisme, sous l'influence de Frumentius, un Syrien devenu évêque d'Aksoum. Ses monnaies remplacent le croissant et le disque par la croix. Il soumet le royaume de Méroé, sur le Nil.",
        "Au VIe siècle, le roi Kaleb envoie une armée au Yémen pour combattre le roi himyarite Dhu Nuwas, accusé de persécuter les chrétiens de Najran. Un général aksoumite, Abraha, prend ensuite le pouvoir au Yémen. Vers 570, les Perses sassanides chassent les Aksoumites d'Arabie."
      ],
      consensus: [
        "Aksoum est l'un des premiers États chrétiens du monde.",
        "Ézana a fait graver des inscriptions en guèze, en grec et en sabéen.",
        "Aksoum a contrôlé le Yémen au VIe siècle."
      ],
      debats: [
        {
          question: "L'expédition au Yémen : croisade ou guerre commerciale ?",
          positions: [
            { titre: "Une guerre de religion", texte: "Kaleb voulait défendre les chrétiens persécutés de Najran, avec l'encouragement de l'empereur byzantin.", qui: "Sources chrétiennes, tradition éthiopienne" },
            { titre: "Une guerre pour le commerce", texte: "Contrôler les deux rives de la mer Rouge permettait de dominer les routes vers l'Inde, face aux Perses.", qui: "Historiens de l'économie" }
          ],
          etat: "Les historiens voient dans l'expédition un mélange de motifs religieux, politiques et commerciaux."
        }
      ],
      moinsConnu: "Selon la tradition musulmane, Abraha aurait marché sur La Mecque avec un éléphant l'année de la naissance du prophète Mahomet ; l'épisode est évoqué dans le Coran.",
      evenements: [
        { annee: 330, titre: "Conversion d'Ézana", lieu: [14.13, 38.72] },
        { annee: 350, titre: "Campagne contre Méroé", lieu: [16.94, 33.75] },
        { annee: 525, titre: "Expédition de Kaleb au Yémen", lieu: [17.49, 44.13] },
        { annee: 570, titre: "Les Perses chassent les Aksoumites du Yémen", lieu: [15.35, 44.2] }
      ],
      acteurs: [
        ["Ézana", "IVe siècle", "Roi converti au christianisme"],
        ["Frumentius", "mort vers 383", "Premier évêque d'Aksoum"],
        ["Kaleb", "VIe siècle", "Roi de l'expédition d'Arabie"],
        ["Abraha", "VIe siècle", "Général devenu maître du Yémen"]
      ]
    },
    {
      titre: "Repli sur les hauts plateaux",
      debut: 570, fin: 960,
      chapo: "Avec l'expansion de l'islam, Aksoum perd le contrôle de la mer Rouge. Le royaume se replie vers l'intérieur et s'efface vers le Xe siècle.",
      recit: [
        "Aksoum accueille en 615 des premiers musulmans persécutés à La Mecque, un épisode qui lui vaut une place particulière dans la tradition islamique. Mais l'expansion arabe ruine progressivement le commerce de la mer Rouge, et le port d'Adulis est abandonné.",
        "La monnaie disparaît au VIIe siècle. La capitale se déplace vers le sud. Selon la tradition, une reine appelée Gudit ravage Aksoum au Xe siècle. La dynastie Zagwé prend ensuite le relais, puis la dynastie salomonide revendique l'héritage aksoumite."
      ],
      consensus: [
        "Aksoum a accueilli des musulmans réfugiés au VIIe siècle.",
        "La perte du commerce maritime a affaibli le royaume.",
        "L'Éthiopie chrétienne se considère comme l'héritière d'Aksoum."
      ],
      debats: [
        {
          question: "Pourquoi Aksoum a-t-elle décliné ?",
          positions: [
            { titre: "La perte du commerce", texte: "L'expansion de l'islam a détourné les routes et privé Aksoum de ses revenus maritimes.", qui: "Stuart Munro-Hay" },
            { titre: "L'épuisement de l'environnement", texte: "La déforestation et l'érosion des sols autour de la capitale auraient rendu la région moins productive.", qui: "Karl Butzer, études environnementales" },
            { titre: "Des conflits internes", texte: "Révoltes de peuples soumis et attaques, comme celle attribuée à la reine Gudit, auraient achevé le royaume.", qui: "Tradition éthiopienne, certains historiens" }
          ],
          etat: "Les historiens combinent ces explications sur plusieurs siècles."
        }
      ],
      moinsConnu: "Selon la tradition éthiopienne, l'arche d'alliance serait conservée dans une chapelle d'Aksoum, que seul un moine gardien a le droit de voir.",
      evenements: [
        { annee: 615, titre: "Accueil des premiers musulmans", lieu: [14.13, 38.72] },
        { annee: 700, titre: "Abandon du port d'Adulis", lieu: [15.26, 39.66] },
        { annee: 960, titre: "Ravages attribués à la reine Gudit", lieu: [14.13, 38.72] }
      ],
      acteurs: [
        ["Armah (Najashi)", "VIIe siècle", "Roi qui accueille les musulmans"],
        ["Gudit", "Xe siècle", "Reine légendaire qui ravage Aksoum"]
      ]
    }
  ],
  lecons: [
    {
      titre: "Une puissance bâtie sur une route dépend de cette route",
      texte: "La richesse d'Aksoum venait du commerce de la mer Rouge. Quand l'expansion de l'islam a détourné ces échanges, le royaume a perdu sa base économique.",
      objection: "Aksoum a survécu plusieurs siècles après l'essor de l'islam ; le déclin a été lent, et d'autres facteurs, comme l'environnement, ont compté."
    },
    {
      titre: "Les aventures lointaines coûtent cher",
      texte: "L'occupation du Yémen a mobilisé hommes et ressources, avant que les Perses n'en chassent les Aksoumites.",
      objection: "L'expédition a aussi assuré un temps le contrôle des deux rives de la mer Rouge ; sa fin tient surtout à la puissance perse."
    },
    {
      titre: "Un héritage peut survivre à l'État",
      texte: "Le christianisme, l'écriture guèze et l'idée d'une monarchie sacrée ont survécu à la chute d'Aksoum et fondé l'identité éthiopienne pendant plus de mille ans.",
      objection: "La continuité revendiquée par les dynasties suivantes a aussi été une construction politique destinée à les légitimer."
    }
  ]
});

HISTOIRE.ajouterEmpire({
  id: 'carolingiens',
  nom: 'Empire carolingien',
  region: 'europe-ouest',
  aire: "France, Allemagne, Italie du Nord, Benelux",
  debut: 751, fin: 987,
  accroche: "Charlemagne, couronné empereur en l'an 800, réunit une grande partie de l'Europe occidentale. Trente ans après sa mort, ses petits-fils se partagent l'empire, et les Vikings ravagent les côtes.",
  intro: "En 751, le maire du palais Pépin le Bref écarte le dernier roi mérovingien et fonde une nouvelle dynastie. Son fils Charlemagne conquiert la Saxe, la Lombardie et la Bavière, puis il est couronné empereur à Rome en 800. Il favorise une renaissance de l'écriture et des écoles. Mais la coutume franque du partage entre héritiers, les révoltes des fils de Louis le Pieux et les invasions vikings, sarrasines et hongroises fragmentent l'empire. En 987, l'élection d'Hugues Capet met fin à la dynastie en Francie occidentale.",
  sources: "Pierre Riché, Les Carolingiens ; Rosamond McKitterick, Charlemagne ; Éginhard, Vie de Charlemagne ; Janet Nelson, King and Emperor ; Robert Folz, Le couronnement impérial de Charlemagne.",
  paysActuels: ['france', 'allemagne', 'italie', 'belgique', 'pays-bas', 'suisse', 'autriche', 'luxembourg'],
  phases: [
    {
      titre: "Pépin et Charlemagne",
      debut: 751, fin: 814,
      chapo: "Pépin le Bref devient roi avec la bénédiction du pape. Charlemagne étend le royaume par la guerre et se fait couronner empereur en 800.",
      recit: [
        "En 751, Pépin le Bref fait enfermer le dernier roi mérovingien dans un monastère et se fait élire roi, avec l'accord du pape. En échange, il protège la papauté contre les Lombards et lui donne des territoires en Italie.",
        "Son fils Charlemagne mène des campagnes presque chaque année : il conquiert la Lombardie en 774, soumet la Saxe en plus de trente ans de guerre, abat les Avars. Le jour de Noël 800, le pape Léon III le couronne empereur à Rome. Il s'entoure de lettrés comme Alcuin, fait copier les textes antiques et crée des écoles."
      ],
      consensus: [
        "Pépin le Bref a fondé la dynastie avec l'appui de la papauté.",
        "Charlemagne a réuni la plus grande partie de l'Europe chrétienne occidentale.",
        "La renaissance carolingienne a sauvé de nombreux textes antiques."
      ],
      debats: [
        {
          question: "Charlemagne, « père de l'Europe » ou conquérant franc ?",
          positions: [
            { titre: "Un père de l'Europe", texte: "Il a uni des territoires qui forment aujourd'hui le cœur de l'Union européenne et diffusé une culture commune. Le prix Charlemagne récompense chaque année des artisans de l'unité européenne.", qui: "Tradition européenne, prix Charlemagne d'Aix-la-Chapelle" },
            { titre: "Un conquérant franc", texte: "Il a imposé la domination franque et le christianisme par la force, notamment aux Saxons, dont des milliers auraient été exécutés à Verden en 782.", qui: "Historiens critiques, mémoire saxonne" }
          ],
          etat: "Les historiens se méfient des usages politiques de Charlemagne, revendiqué aussi bien par la France que par l'Allemagne."
        }
      ],
      moinsConnu: "Selon son biographe Éginhard, Charlemagne savait lire mais s'efforçait sans grand succès d'apprendre à écrire : il gardait des tablettes sous son oreiller pour s'exercer la nuit.",
      evenements: [
        { annee: 751, titre: "Pépin le Bref devient roi", lieu: [49.38, 2.98] },
        { annee: 774, titre: "Conquête du royaume lombard", lieu: [45.19, 9.16] },
        { annee: 782, titre: "Massacre de Verden", lieu: [52.92, 9.23] },
        { annee: 800, titre: "Couronnement impérial à Rome", lieu: [41.9, 12.45] }
      ],
      acteurs: [
        ["Pépin le Bref", "714-768", "Premier roi carolingien"],
        ["Charlemagne", "vers 742-814", "Roi des Francs et empereur"],
        ["Widukind", "VIIIe siècle", "Chef de la résistance saxonne"],
        ["Alcuin", "vers 735-804", "Lettré anglo-saxon de la cour"],
        ["Léon III", "mort en 816", "Pape qui couronne Charlemagne"]
      ]
    },
    {
      titre: "Partages et invasions",
      debut: 814, fin: 888,
      chapo: "Louis le Pieux affronte les révoltes de ses fils. Le traité de Verdun partage l'empire en 843, alors que les Vikings pillent les côtes et les fleuves.",
      recit: [
        "Louis le Pieux tente de préserver l'unité de l'empire, mais ses projets de succession provoquent les révoltes de ses fils, qui le déposent un temps en 833. À sa mort, ses fils se font la guerre. En 843, le traité de Verdun partage l'empire en trois : la Francie occidentale de Charles le Chauve, la Francie orientale de Louis le Germanique et la Lotharingie de Lothaire, qui garde le titre impérial.",
        "Les Vikings remontent la Seine, la Loire et le Rhin et pillent les monastères ; Paris est attaqué à plusieurs reprises. Les rois doivent s'appuyer sur les grands seigneurs, qui transmettent de plus en plus leurs charges à leurs fils."
      ],
      consensus: [
        "Le traité de Verdun a divisé l'empire en trois royaumes.",
        "Les raids vikings ont durement frappé les régions fluviales.",
        "Les grands seigneurs ont gagné en autonomie."
      ],
      debats: [
        {
          question: "Le traité de Verdun est-il l'acte de naissance de la France et de l'Allemagne ?",
          positions: [
            { titre: "Oui", texte: "Les serments de Strasbourg de 842, prêtés en langue romane et en langue germanique, et le partage de 843 dessinent les futures France et Allemagne.", qui: "Historiographie nationale du XIXe siècle" },
            { titre: "Une lecture rétrospective", texte: "Le partage était une affaire de famille, sans conscience nationale ; les frontières ont ensuite beaucoup changé.", qui: "Historiens actuels" }
          ],
          etat: "Les historiens rejettent l'idée d'une naissance des nations en 843, tout en reconnaissant l'importance du partage."
        }
      ],
      moinsConnu: "Les serments de Strasbourg de 842 sont considérés comme le plus ancien texte conservé en langue romane, ancêtre du français.",
      evenements: [
        { annee: 833, titre: "Déposition temporaire de Louis le Pieux", lieu: [47.75, 7.33] },
        { annee: 842, titre: "Serments de Strasbourg", lieu: [48.58, 7.75] },
        { annee: 843, titre: "Traité de Verdun", lieu: [49.16, 5.38] },
        { annee: 845, titre: "Les Vikings attaquent Paris", lieu: [48.85, 2.35] },
        { annee: 877, titre: "Capitulaire de Quierzy", lieu: [49.57, 3.14] }
      ],
      acteurs: [
        ["Louis le Pieux", "778-840", "Fils et successeur de Charlemagne"],
        ["Lothaire Ier", "795-855", "Empereur, roi de Lotharingie"],
        ["Louis le Germanique", "vers 806-876", "Roi de Francie orientale"],
        ["Charles le Chauve", "823-877", "Roi de Francie occidentale"],
        ["Ragnar", "IXe siècle", "Chef viking de l'attaque de Paris en 845"]
      ]
    },
    {
      titre: "La fin de la dynastie",
      debut: 888, fin: 987,
      chapo: "L'empire, brièvement réuni, est définitivement divisé en 888. Les grands élisent des rois hors de la dynastie, jusqu'à Hugues Capet en 987.",
      recit: [
        "Charles le Gros réunit un temps tout l'empire, mais il est déposé en 887 après avoir payé les Vikings plutôt que de les combattre devant Paris. En 888, plusieurs rois sont élus dans les différentes parties. En Francie occidentale, les grands alternent entre Carolingiens et membres de la famille des Robertiens, comme Eudes, défenseur de Paris.",
        "En 911, Charles le Simple cède la région de Rouen au chef viking Rollon, origine de la Normandie. La même année, la lignée carolingienne s'éteint en Francie orientale. En 987, à la mort de Louis V, les grands élisent Hugues Capet, fondateur de la dynastie capétienne."
      ],
      consensus: [
        "L'unité de l'empire disparaît définitivement en 888.",
        "La Normandie naît d'une concession aux Vikings en 911.",
        "Hugues Capet est élu roi en 987."
      ],
      debats: [
        {
          question: "La fin des Carolingiens : anarchie féodale ou nouvel ordre ?",
          positions: [
            { titre: "Une anarchie", texte: "L'autorité royale s'effondre, les châtelains font régner la violence et l'ordre public disparaît : c'est la « mutation de l'an mil ».", qui: "Georges Duby, Guy Bois, Jean-Pierre Poly" },
            { titre: "Une transformation progressive", texte: "Les structures carolingiennes se sont prolongées longtemps et les changements ont été plus lents et moins violents qu'on ne l'a dit.", qui: "Dominique Barthélemy" }
          ],
          etat: "Le débat sur la mutation de l'an mil a divisé les médiévistes ; la thèse d'une rupture brutale est aujourd'hui nuancée."
        }
      ],
      moinsConnu: "Les surnoms des rois carolingiens, comme « le Chauve », « le Bègue » ou « le Simple », ont souvent été donnés bien après leur mort, et « le Simple » signifiait sans doute « le sincère ».",
      evenements: [
        { annee: 887, titre: "Déposition de Charles le Gros", lieu: [49.93, 8.4] },
        { annee: 888, titre: "Eudes élu roi en Francie occidentale", lieu: [48.85, 2.35] },
        { annee: 911, titre: "Traité de Saint-Clair-sur-Epte", lieu: [49.2, 1.68] },
        { annee: 987, titre: "Élection d'Hugues Capet", lieu: [49.25, 2.6] }
      ],
      acteurs: [
        ["Charles le Gros", "839-888", "Dernier empereur de tout l'empire"],
        ["Eudes", "vers 860-898", "Comte de Paris, roi élu"],
        ["Charles le Simple", "879-929", "Roi qui cède la Normandie"],
        ["Rollon", "mort vers 930", "Chef viking, premier maître de la Normandie"],
        ["Hugues Capet", "vers 940-996", "Fondateur de la dynastie capétienne"]
      ]
    }
  ],
  lecons: [
    {
      titre: "Partager l'héritage, c'est partager l'empire",
      texte: "Selon la coutume franque, le royaume se partageait entre les fils. Cette règle a transformé chaque succession en guerre familiale et divisé l'empire en une génération.",
      objection: "Le partage permettait aussi de gouverner des territoires immenses avec des moyens limités, et l'unité sous Charlemagne était en partie due au hasard de la mort de ses frères."
    },
    {
      titre: "Un empire bâti par un homme lui survit mal",
      texte: "La cohésion de l'empire reposait sur le prestige et l'énergie de Charlemagne, et sur un butin de guerre qui s'est tari après la fin des conquêtes.",
      objection: "Les institutions carolingiennes, les écoles et l'Église ont duré bien au-delà de l'empire et ont façonné l'Europe médiévale."
    },
    {
      titre: "Qui défend le territoire finit par le gouverner",
      texte: "Face aux Vikings, ce sont les comtes et les seigneurs locaux qui ont organisé la défense. Ils en ont tiré un pouvoir que les rois n'ont plus pu reprendre, comme les Robertiens à Paris.",
      objection: "Le rôle des invasions dans l'affaiblissement royal a été discuté : les luttes entre héritiers carolingiens avaient déjà renforcé l'aristocratie."
    }
  ]
});

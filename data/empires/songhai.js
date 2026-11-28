HISTOIRE.ajouterEmpire({
  id: 'songhai',
  nom: 'Empire songhaï',
  region: 'afrique-ouest',
  aire: "Boucle du Niger, du Sénégal au Niger actuel",
  debut: 1464, fin: 1591,
  accroche: "Le plus grand empire de l'histoire de l'Afrique de l'Ouest, avec Gao et Tombouctou. Divisé par les querelles de succession, il s'effondre en une bataille face à une armée marocaine munie d'armes à feu.",
  intro: "Le Songhaï, royaume établi autour de Gao sur le fleuve Niger, devient un empire sous Sonni Ali, qui conquiert Tombouctou et Djenné. Les Askia, une nouvelle dynastie, organisent un État musulman centralisé qui domine la boucle du Niger et les routes transsahariennes. En 1591, une armée envoyée par le sultan du Maroc, équipée d'arquebuses, bat l'armée songhaï à Tondibi. L'empire se disloque.",
  sources: "Jean Rouch, Contribution à l'histoire des Songhay ; John Hunwick, Timbuktu and the Songhay Empire ; Abderrahman es-Saadi, Tarikh es-Soudan ; Michael Gomez, African Dominion.",
  paysActuels: ['mali', 'niger', 'senegal', 'mauritanie', 'burkina-faso', 'nigeria'],
  phases: [
    {
      titre: "Sonni Ali le conquérant",
      debut: 1464, fin: 1493,
      chapo: "Sonni Ali transforme le royaume de Gao en empire. Il prend Tombouctou en 1468 et Djenné après un long siège.",
      recit: [
        "Le royaume songhaï existe autour de Gao depuis des siècles, longtemps vassal du Mali. Sonni Ali, qui monte sur le trône en 1464, profite de l'affaiblissement du Mali. Avec une cavalerie mobile et une flotte de pirogues sur le Niger, il mène des campagnes incessantes.",
        "Il prend Tombouctou aux Touaregs en 1468 et persécute une partie des lettrés de la ville, qu'il soupçonne de complicité avec ses ennemis. Il s'empare de Djenné vers 1473 et combat les Mossi. Il meurt en 1492, noyé selon certaines traditions au retour d'une campagne."
      ],
      consensus: [
        "Sonni Ali a fait du Songhaï un empire.",
        "Il a pris Tombouctou et Djenné.",
        "Ses relations avec les lettrés musulmans de Tombouctou ont été conflictuelles."
      ],
      debats: [
        {
          question: "Sonni Ali : tyran ou héros ?",
          positions: [
            { titre: "Un tyran impie", texte: "Les chroniques de Tombouctou le décrivent comme un souverain cruel, mauvais musulman et persécuteur des savants.", qui: "Tarikh es-Soudan, Tarikh el-Fettach" },
            { titre: "Un héros national", texte: "Ces chroniques ont été écrites par des lettrés liés à la dynastie rivale des Askia. La tradition orale songhaï fait de lui un grand roi magicien et un bâtisseur d'empire.", qui: "Tradition orale, historiens comme Jean Rouch" }
          ],
          etat: "Les historiens lisent les chroniques avec prudence et voient en Sonni Ali un conquérant pragmatique, mêlant islam et religion traditionnelle."
        }
      ],
      moinsConnu: "Sonni Ali fit creuser un canal de plusieurs centaines de kilomètres pour atteindre la ville de Oualata par voie d'eau ; le chantier fut abandonné.",
      evenements: [
        { annee: 1464, titre: "Avènement de Sonni Ali", lieu: [16.27, -0.04] },
        { annee: 1468, titre: "Prise de Tombouctou", lieu: [16.77, -3.01] },
        { annee: 1473, titre: "Prise de Djenné", lieu: [13.9, -4.55] },
        { annee: 1492, titre: "Mort de Sonni Ali", lieu: [16.27, -0.04] }
      ],
      acteurs: [
        ["Sonni Ali Ber", "mort en 1492", "Fondateur de l'empire"],
        ["Sonni Baro", "XVe siècle", "Fils de Sonni Ali, renversé en 1493"]
      ]
    },
    {
      titre: "L'apogée des Askia",
      debut: 1493, fin: 1582,
      chapo: "Askia Mohammed prend le pouvoir en 1493 et bâtit un État musulman centralisé. Sous Askia Daoud, l'empire connaît son apogée.",
      recit: [
        "En 1493, le général Mohammed Touré renverse le fils de Sonni Ali et fonde la dynastie des Askia. En 1496-1497, il fait le pèlerinage à La Mecque, où il obtient le titre de calife du Soudan. Il organise l'empire en provinces, crée une armée permanente, un corps de fonctionnaires et favorise les savants de Tombouctou.",
        "En 1528, Askia Mohammed, devenu aveugle, est renversé par son fils. Ses successeurs se disputent le trône, mais Askia Daoud, qui règne de 1549 à 1582, apporte stabilité et prospérité. Tombouctou compte alors des milliers d'étudiants et de nombreuses bibliothèques."
      ],
      consensus: [
        "Askia Mohammed a fondé une administration centralisée.",
        "Tombouctou a connu son apogée intellectuel au XVIe siècle.",
        "L'empire contrôlait les routes du sel et de l'or."
      ],
      debats: [
        {
          question: "Tombouctou était-elle une « université » ?",
          positions: [
            { titre: "Une grande université", texte: "Les mosquées de Sankoré, Djingareyber et Sidi Yahia formaient un centre d'enseignement comparable aux universités médiévales.", qui: "Mémoire nationale, présentations courantes" },
            { titre: "Un réseau de maîtres", texte: "L'enseignement se faisait autour de maîtres individuels, dans les mosquées et les maisons, sans institution unique comparable à une université européenne.", qui: "John Hunwick, historiens spécialistes" }
          ],
          etat: "Les historiens parlent plutôt d'un réseau savant très actif que d'une université au sens européen."
        }
      ],
      moinsConnu: "Des centaines de milliers de manuscrits sont conservés à Tombouctou ; en 2012-2013, des bibliothécaires en ont fait sortir clandestinement une grande partie pour les sauver des groupes armés.",
      evenements: [
        { annee: 1493, titre: "Askia Mohammed prend le pouvoir", lieu: [16.27, -0.04] },
        { annee: 1496, titre: "Pèlerinage d'Askia Mohammed", lieu: [21.42, 39.83] },
        { annee: 1528, titre: "Askia Mohammed renversé par son fils", lieu: [16.27, -0.04] },
        { annee: 1549, titre: "Avènement d'Askia Daoud", lieu: [16.27, -0.04] }
      ],
      acteurs: [
        ["Askia Mohammed", "vers 1443-1538", "Fondateur de la dynastie des Askia"],
        ["Ahmed Baba", "1556-1627", "Grand savant de Tombouctou"],
        ["Askia Daoud", "mort en 1582", "Empereur de l'apogée"],
        ["Léon l'Africain", "vers 1494-vers 1554", "Voyageur qui décrit Tombouctou"]
      ]
    },
    {
      titre: "Querelles et défaite de Tondibi",
      debut: 1582, fin: 1591,
      chapo: "Après la mort d'Askia Daoud, les guerres de succession affaiblissent l'empire. Une armée marocaine traverse le Sahara et l'emporte à Tondibi en 1591.",
      recit: [
        "Les fils d'Askia Daoud se disputent le pouvoir, et une guerre civile éclate en 1588. Le sultan du Maroc Ahmed al-Mansour, qui convoite l'or et les mines de sel de Taghaza, envoie en 1590 une armée d'environ quatre mille hommes, dont beaucoup de renégats espagnols, menée par Djouder Pacha.",
        "Après une traversée meurtrière du désert, cette armée équipée d'arquebuses et de canons affronte une armée songhaï bien plus nombreuse à Tondibi, près de Gao, le 13 mars 1591. Les Songhaï sont mis en déroute. Gao et Tombouctou sont occupées. La résistance continue au sud, mais l'empire est brisé."
      ],
      consensus: [
        "Les querelles de succession ont affaibli l'empire avant l'invasion.",
        "L'armée marocaine disposait d'armes à feu que les Songhaï n'avaient pas.",
        "Tondibi a provoqué l'effondrement de l'empire."
      ],
      debats: [
        {
          question: "Les armes à feu ont-elles décidé de la bataille ?",
          positions: [
            { titre: "Oui", texte: "Les arquebuses et le bruit des détonations ont semé la panique dans une armée qui n'en avait jamais affronté.", qui: "Récit traditionnel" },
            { titre: "Pas seulement", texte: "La guerre civile, la défection de certains chefs et l'absence de stratégie face à un ennemi venu du désert ont pesé autant que la technique.", qui: "Historiens actuels" }
          ],
          etat: "Les historiens combinent avantage technique et faiblesses politiques du Songhaï."
        }
      ],
      moinsConnu: "Le savant Ahmed Baba fut déporté à Marrakech par les Marocains ; il y enseigna, puis, revenu à Tombouctou, écrivit un traité contre la mise en esclavage des musulmans d'Afrique noire.",
      evenements: [
        { annee: 1588, titre: "Guerre civile songhaï", lieu: [16.27, -0.04] },
        { annee: 1590, titre: "Départ de l'armée de Djouder Pacha", lieu: [31.63, -7.99] },
        { annee: 1591, titre: "Bataille de Tondibi", lieu: [16.62, -0.24] }
      ],
      acteurs: [
        ["Askia Ishaq II", "mort en 1591", "Dernier empereur, vaincu à Tondibi"],
        ["Ahmed al-Mansour", "1549-1603", "Sultan du Maroc"],
        ["Djouder Pacha", "mort en 1605", "Chef de l'armée marocaine"]
      ]
    }
  ],
  lecons: [
    {
      titre: "La guerre de succession ouvre la porte à l'envahisseur",
      texte: "Le Maroc a attaqué juste après une guerre civile entre héritiers d'Askia Daoud. Un empire uni aurait eu plus de chances de résister à une armée épuisée par la traversée du désert.",
      objection: "L'écart technique était réel, et l'empire avait déjà survécu à plusieurs crises de succession."
    },
    {
      titre: "Une richesse convoitée attire les ennemis",
      texte: "L'or et les mines de sel de Taghaza faisaient du Songhaï une cible pour le Maroc, qui cherchait à financer ses propres ambitions.",
      objection: "Le Maroc n'a pas tiré de grands profits de sa conquête : l'or a continué à circuler vers la côte atlantique, et l'occupation s'est vite affaiblie."
    },
    {
      titre: "Ne pas croire le désert infranchissable",
      texte: "Les Songhaï pensaient le Sahara impossible à traverser pour une armée. Cette confiance a retardé leur préparation.",
      objection: "Le récit de cette confiance vient en partie de chroniques postérieures ; la traversée a effectivement été désastreuse pour les Marocains, ce qui donnait du crédit à ce calcul."
    }
  ]
});

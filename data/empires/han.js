HISTOIRE.ajouterEmpire({
  id: 'han',
  nom: 'Empire des Han',
  region: 'asie-est',
  aire: "Chine, Corée du Nord, Vietnam du Nord, Asie centrale",
  debut: -206, fin: 220,
  accroche: "Quatre siècles qui ont façonné la Chine : le confucianisme d'État, les routes de la soie, le papier. Une chute causée par les intrigues de palais, une grande révolte paysanne et des seigneurs de guerre.",
  intro: "Fondée par un paysan devenu empereur, la dynastie Han gouverne la Chine pendant plus de quatre siècles, presque au même moment que l'Empire romain, avec une population comparable. Elle fait du confucianisme la doctrine de l'État, recrute des fonctionnaires lettrés, ouvre les routes de la soie et repousse les nomades Xiongnu. Après une brève interruption, la dynastie se rétablit, puis s'effondre sous l'effet des luttes de cour, de la révolte des Turbans jaunes et des seigneurs de guerre. La majorité des Chinois se disent encore aujourd'hui « Han ».",
  sources: "Mark Edward Lewis, The Early Chinese Empires : Qin and Han ; Michael Loewe, The Government of the Qin and Han Empires ; Sima Qian, Mémoires historiques ; Walter Scheidel (dir.), Rome and China.",
  paysActuels: ['chine', 'vietnam', 'coree', 'mongolie', 'kirghizistan'],
  phases: [
    {
      titre: "Les Han occidentaux",
      debut: -206, fin: 9,
      chapo: "Liu Bang fonde la dynastie après la chute des Qin. L'empereur Wu étend l'empire, impose le confucianisme et ouvre les routes vers l'Asie centrale.",
      recit: [
        "Après l'effondrement de la dynastie Qin, le chef rebelle Liu Bang, d'origine modeste, l'emporte sur ses rivaux et devient empereur en 202 av. J.-C. avec Chang'an comme capitale. Il adoucit les lois très dures des Qin tout en gardant leur organisation centralisée.",
        "L'empereur Wu, qui règne de 141 à 87 av. J.-C., fait du confucianisme la doctrine officielle, crée une académie impériale, établit des monopoles d'État sur le sel et le fer et mène de longues guerres contre les Xiongnu. L'envoyé Zhang Qian ouvre la route vers l'Asie centrale, début des routes de la soie."
      ],
      consensus: [
        "Les Han ont fait du confucianisme l'idéologie de l'État chinois.",
        "Les routes de la soie se développent sous l'empereur Wu.",
        "L'organisation administrative des Han a servi de modèle pour deux millénaires."
      ],
      debats: [
        {
          question: "Les monopoles du sel et du fer : nécessité ou abus ?",
          positions: [
            { titre: "Une nécessité", texte: "Ils finançaient les guerres contre les Xiongnu et limitaient la puissance des grands marchands.", qui: "Ministres légistes, Sang Hongyang" },
            { titre: "Un abus", texte: "Ils appauvrissaient le peuple et produisaient des outils de mauvaise qualité ; l'État ne devait pas faire de commerce.", qui: "Lettrés confucéens du débat de 81 av. J.-C." }
          ],
          etat: "Le « débat sur le sel et le fer » est resté une référence chinoise sur le rôle de l'État dans l'économie."
        }
      ],
      moinsConnu: "Le grand historien Sima Qian, condamné à la castration pour avoir défendu un général vaincu, choisit de survivre pour achever ses « Mémoires historiques », modèle de toute l'historiographie chinoise.",
      evenements: [
        { annee: -202, titre: "Liu Bang devient empereur", lieu: [34.27, 108.9] },
        { annee: -138, titre: "Mission de Zhang Qian vers l'ouest", lieu: [34.27, 108.9] },
        { annee: -119, titre: "Victoire majeure contre les Xiongnu", lieu: [44.0, 106.0] },
        { annee: -81, titre: "Débat sur le sel et le fer", lieu: [34.27, 108.9] }
      ],
      acteurs: [
        ["Liu Bang (Gaozu)", "256-195 av. J.-C.", "Fondateur de la dynastie"],
        ["Impératrice Lü", "241-180 av. J.-C.", "Régente toute-puissante"],
        ["Empereur Wu", "156-87 av. J.-C.", "Empereur de l'expansion"],
        ["Zhang Qian", "mort en 114 av. J.-C.", "Explorateur de l'Asie centrale"],
        ["Sima Qian", "vers 145-86 av. J.-C.", "Historien"]
      ]
    },
    {
      titre: "Wang Mang et les Han orientaux",
      debut: 9, fin: 184,
      chapo: "Le ministre Wang Mang usurpe le trône et lance des réformes radicales. Renversé, il laisse place aux Han orientaux, installés à Luoyang.",
      recit: [
        "En 9 apr. J.-C., Wang Mang, parent de l'impératrice, fonde sa propre dynastie, les Xin. Il tente de nationaliser les terres, d'interdire la vente d'esclaves et de réformer la monnaie. Des inondations du fleuve Jaune et des révoltes, dont celle des Sourcils rouges, le renversent en 23.",
        "Un membre de la famille Han, Liu Xiu, rétablit la dynastie en 25 avec Luoyang pour capitale. Les Han orientaux connaissent une période de prospérité. Le général Ban Chao contrôle le bassin du Tarim, et Cai Lun présente à l'empereur un procédé de fabrication du papier en 105."
      ],
      consensus: [
        "Wang Mang a interrompu la dynastie Han de 9 à 23.",
        "Les Han orientaux ont rétabli l'empire avec Luoyang pour capitale.",
        "Le papier s'est diffusé sous les Han orientaux."
      ],
      debats: [
        {
          question: "Wang Mang : usurpateur ou réformateur avant l'heure ?",
          positions: [
            { titre: "Un usurpateur", texte: "Les historiens chinois traditionnels le présentent comme un traître hypocrite qui a volé le trône et ruiné le pays.", qui: "Historiographie confucéenne" },
            { titre: "Un réformateur", texte: "Certains ont vu en lui un idéaliste qui voulait réduire les inégalités foncières ; Hu Shi l'a même qualifié de premier socialiste.", qui: "Hu Shi, historiens du XXe siècle" }
          ],
          etat: "Les historiens actuels voient surtout un réformateur maladroit, victime aussi des catastrophes naturelles."
        }
      ],
      moinsConnu: "En 166, des voyageurs se présentant comme envoyés du « roi de Da Qin », probablement l'Empire romain de Marc Aurèle, arrivèrent à la cour Han par la mer.",
      evenements: [
        { annee: 9, titre: "Wang Mang fonde la dynastie Xin", lieu: [34.27, 108.9] },
        { annee: 25, titre: "Rétablissement des Han à Luoyang", lieu: [34.62, 112.45] },
        { annee: 105, titre: "Cai Lun et le papier", lieu: [34.62, 112.45] },
        { annee: 166, titre: "Ambassade venue de Rome", lieu: [34.62, 112.45] }
      ],
      acteurs: [
        ["Wang Mang", "45 av. J.-C.-23 apr. J.-C.", "Usurpateur réformateur"],
        ["Liu Xiu (Guangwu)", "5 av. J.-C.-57 apr. J.-C.", "Restaurateur de la dynastie"],
        ["Ban Chao", "32-102", "Général en Asie centrale"],
        ["Ban Zhao", "vers 45-117", "Historienne et lettrée"],
        ["Cai Lun", "vers 50-121", "Eunuque associé à l'invention du papier"]
      ]
    },
    {
      titre: "Eunuques, Turbans jaunes et seigneurs de guerre",
      debut: 184, fin: 220,
      chapo: "Les luttes entre eunuques et clans de l'impératrice paralysent la cour. La révolte des Turbans jaunes éclate en 184. Les généraux qui l'écrasent se partagent l'empire.",
      recit: [
        "À partir du IIe siècle, des empereurs montés enfants sur le trône sont dominés soit par la famille de l'impératrice, soit par les eunuques du palais. Les grands propriétaires accaparent les terres, et les paysans s'endettent. En 184, la secte taoïste des Turbans jaunes soulève des centaines de milliers de paysans.",
        "Pour écraser la révolte, la cour confie des armées à des généraux qui deviennent des seigneurs de guerre. En 189, le général Dong Zhuo s'empare de la capitale et brûle Luoyang. Cao Cao prend le contrôle de l'empereur. En 220, son fils Cao Pi force le dernier empereur Han à abdiquer, ouvrant l'époque des Trois Royaumes."
      ],
      consensus: [
        "Les luttes de cour ont affaibli l'autorité impériale.",
        "La révolte des Turbans jaunes a été le détonateur de la chute.",
        "Les généraux chargés de réprimer la révolte ont pris le pouvoir."
      ],
      debats: [
        {
          question: "Les eunuques sont-ils responsables de la chute ?",
          positions: [
            { titre: "Oui", texte: "Les historiens confucéens accusent les eunuques d'avoir corrompu la cour, persécuté les lettrés et affaibli l'État.", qui: "Historiographie traditionnelle" },
            { titre: "Des boucs émissaires", texte: "Les eunuques étaient souvent les alliés de l'empereur contre les familles puissantes ; les sources viennent de leurs ennemis lettrés. Les causes profondes sont foncières et militaires.", qui: "Historiens modernes" }
          ],
          etat: "Les historiens actuels relativisent le rôle des eunuques et insistent sur la crise agraire et la militarisation."
        }
      ],
      moinsConnu: "Le roman « Les Trois Royaumes », écrit plus d'un millénaire plus tard, a rendu ces seigneurs de guerre célèbres jusque dans les jeux vidéo, au prix de nombreuses inventions.",
      evenements: [
        { annee: 184, titre: "Révolte des Turbans jaunes", lieu: [36.0, 114.5] },
        { annee: 189, titre: "Dong Zhuo s'empare de Luoyang", lieu: [34.62, 112.45] },
        { annee: 208, titre: "Bataille de la Falaise rouge", lieu: [29.88, 113.62] },
        { annee: 220, titre: "Abdication du dernier empereur Han", lieu: [34.0, 113.8] }
      ],
      acteurs: [
        ["Zhang Jue", "mort en 184", "Chef des Turbans jaunes"],
        ["Dong Zhuo", "mort en 192", "Seigneur de guerre"],
        ["Cao Cao", "155-220", "Seigneur de guerre maître de la cour"],
        ["Liu Bei", "161-223", "Prétendant Han, futur roi de Shu"],
        ["Empereur Xian", "181-234", "Dernier empereur Han"]
      ]
    }
  ],
  lecons: [
    {
      titre: "Le remède peut devenir le mal",
      texte: "Pour écraser les Turbans jaunes, la cour a donné des armées et des pouvoirs à des généraux. Une fois la révolte vaincue, ces généraux ont gardé leurs troupes et détruit la dynastie.",
      objection: "La cour n'avait guère d'autre choix : sans ces armées, la révolte aurait pu renverser elle-même la dynastie."
    },
    {
      titre: "Une cour divisée ne gouverne plus",
      texte: "Les luttes entre eunuques, clans des impératrices et lettrés ont absorbé l'énergie de l'État pendant des décennies, au détriment de la gestion des crises.",
      objection: "Ces luttes existaient aussi aux époques de prospérité ; elles ont pesé surtout parce que la base fiscale et agraire de l'État s'effondrait."
    },
    {
      titre: "Les inégalités foncières minent l'État",
      texte: "En concentrant les terres, les grandes familles ont soustrait des paysans à l'impôt et au service militaire, affaiblissant l'État tout en nourrissant les révoltes.",
      objection: "Les sources sur la répartition des terres sont rares ; cette lecture a parfois été influencée par des théories modernes, notamment marxistes."
    }
  ]
});

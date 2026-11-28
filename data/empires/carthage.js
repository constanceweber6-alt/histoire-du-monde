HISTOIRE.ajouterEmpire({
  id: 'carthage',
  nom: 'Carthage',
  region: 'afrique-nord',
  aire: "Afrique du Nord, Sicile, Sardaigne, Espagne",
  debut: -814, fin: -146,
  accroche: "La grande puissance maritime de la Méditerranée occidentale, fondée par des Phéniciens. Elle perd trois guerres contre Rome malgré le génie d'Hannibal, puis elle est rasée en 146 av. J.-C.",
  intro: "Fondée selon la tradition en 814 av. J.-C. par des colons venus de Tyr, Carthage devient une république marchande qui domine les routes maritimes de la Méditerranée occidentale. Elle contrôle l'Afrique du Nord, la Sardaigne, une partie de la Sicile et de l'Espagne. Ses rivalités avec Rome débouchent sur les trois guerres puniques. Malgré les victoires d'Hannibal en Italie, Carthage est vaincue, puis détruite par les Romains en 146 av. J.-C. Nous la connaissons surtout par ses ennemis.",
  sources: "Serge Lancel, Carthage ; Richard Miles, Carthage Must Be Destroyed ; Polybe, Histoires ; Tite-Live, Histoire romaine ; Dexter Hoyos, Hannibal's Dynasty.",
  paysActuels: ['tunisie', 'algerie', 'libye', 'maroc', 'espagne', 'italie', 'malte'],
  phases: [
    {
      titre: "La colonie devenue puissance",
      debut: -814, fin: -480,
      chapo: "Des Phéniciens de Tyr fondent Carthage sur la côte de l'actuelle Tunisie. La ville prend la tête des comptoirs phéniciens d'Occident.",
      recit: [
        "Selon la légende, la princesse tyrienne Élissa, appelée Didon par les Romains, fonde Carthage en 814 av. J.-C. Le nom signifie « ville nouvelle ». Les fouilles confirment une fondation à la fin du IXe ou au VIIIe siècle av. J.-C.",
        "Quand Tyr tombe sous la domination assyrienne puis babylonienne, Carthage devient le centre du monde phénicien d'Occident. Elle fonde des comptoirs, s'allie aux Étrusques contre les Grecs et affronte les cités grecques de Sicile. En 480 av. J.-C., elle est battue à Himère."
      ],
      consensus: [
        "Carthage a été fondée par des Phéniciens venus de Tyr.",
        "Elle a pris la tête des comptoirs phéniciens d'Occident.",
        "Sa richesse reposait sur le commerce maritime et l'agriculture africaine."
      ],
      debats: [
        {
          question: "Les Carthaginois sacrifiaient-ils leurs enfants ?",
          positions: [
            { titre: "Oui, rituellement", texte: "Les auteurs grecs et romains décrivent des sacrifices d'enfants. Les tophets, sanctuaires remplis d'urnes contenant des os d'enfants brûlés et des stèles votives, le confirmeraient.", qui: "Lawrence Stager, Paolo Xella" },
            { titre: "Non, ou rarement", texte: "Les tophets seraient des cimetières d'enfants morts en bas âge, et les récits antiques relèveraient de la propagande ennemie.", qui: "M'hamed Fantar, Jeffrey Schwartz" }
          ],
          etat: "La majorité des spécialistes admettent aujourd'hui que des sacrifices ont eu lieu, sans s'accorder sur leur fréquence."
        }
      ],
      moinsConnu: "Selon la légende, Élissa obtint pour fonder la ville « autant de terre que peut en couvrir une peau de bœuf ». Elle découpa la peau en lanières très fines pour entourer toute une colline, la Byrsa.",
      evenements: [
        { annee: -814, titre: "Fondation légendaire de Carthage", lieu: [36.85, 10.32] },
        { annee: -654, titre: "Fondation d'Ibiza", lieu: [38.9, 1.43] },
        { annee: -535, titre: "Bataille d'Alalia contre les Grecs", lieu: [42.1, 9.5] },
        { annee: -480, titre: "Défaite d'Himère", lieu: [37.97, 13.82] }
      ],
      acteurs: [
        ["Élissa (Didon)", "IXe siècle av. J.-C.", "Fondatrice légendaire"],
        ["Magon", "VIe siècle av. J.-C.", "Fondateur de la dynastie des Magonides"],
        ["Hamilcar le Magonide", "mort en 480 av. J.-C.", "Général vaincu à Himère"]
      ]
    },
    {
      titre: "La république marchande face à Rome",
      debut: -480, fin: -241,
      chapo: "Carthage devient une république gouvernée par des magistrats et un sénat. Elle domine la Méditerranée occidentale jusqu'à la première guerre punique.",
      recit: [
        "Carthage est gouvernée par deux magistrats élus, les suffètes, un sénat de riches familles et une assemblée du peuple. Aristote cite sa constitution en exemple. Sa flotte domine la mer, mais son armée est surtout composée de mercenaires et d'alliés.",
        "En 264 av. J.-C., une querelle en Sicile déclenche la première guerre contre Rome. Les Romains construisent une flotte et finissent par l'emporter aux îles Égates en 241. Carthage perd la Sicile et doit payer une lourde indemnité."
      ],
      consensus: [
        "Carthage a été une république aristocratique admirée par Aristote.",
        "Son armée reposait largement sur des mercenaires.",
        "La première guerre punique s'est jouée en grande partie sur mer."
      ],
      debats: [
        {
          question: "Qui porte la responsabilité de la première guerre punique ?",
          positions: [
            { titre: "Rome", texte: "Rome a saisi le prétexte de Messine pour s'implanter en Sicile, zone d'influence carthaginoise.", qui: "Historiens critiques de l'impérialisme romain" },
            { titre: "Une escalade non voulue", texte: "Aucune des deux puissances ne cherchait une guerre longue ; une intervention locale a dégénéré.", qui: "Polybe, une partie des historiens modernes" }
          ],
          etat: "Les historiens y voient surtout une escalade, dans laquelle Rome a pris l'initiative."
        }
      ],
      moinsConnu: "Le Carthaginois Magon écrivit un grand traité d'agriculture en vingt-huit livres, que le Sénat romain fit traduire en latin après la destruction de la ville.",
      evenements: [
        { annee: -264, titre: "Début de la première guerre punique", lieu: [38.19, 15.55] },
        { annee: -256, titre: "Débarquement romain en Afrique", lieu: [36.85, 11.1] },
        { annee: -241, titre: "Défaite des îles Égates", lieu: [37.97, 12.25] }
      ],
      acteurs: [
        ["Hannon le Navigateur", "Ve siècle av. J.-C.", "Explorateur des côtes atlantiques de l'Afrique"],
        ["Hamilcar Barca", "vers 275-228 av. J.-C.", "Général en Sicile"],
        ["Hannon le Grand", "IIIe siècle av. J.-C.", "Chef du parti opposé aux Barcides"]
      ]
    },
    {
      titre: "Hannibal et la destruction",
      debut: -241, fin: -146,
      chapo: "Les Barcides bâtissent un empire en Espagne. Hannibal traverse les Alpes et écrase les Romains à Cannes, mais perd la guerre. Rome rase Carthage en 146.",
      recit: [
        "Après la terrible guerre des mercenaires, que Carthage ne peut plus payer, Hamilcar Barca conquiert une grande partie de l'Espagne. Son fils Hannibal franchit les Pyrénées et les Alpes avec des éléphants en 218 av. J.-C. et anéantit une armée romaine à Cannes en 216.",
        "Rome refuse de céder, évite les batailles et frappe l'Espagne puis l'Afrique. Rappelé, Hannibal est vaincu par Scipion à Zama en 202. Carthage se relève économiquement. Poussée par Caton, Rome déclare une troisième guerre ; après trois ans de siège, la ville est détruite en 146 av. J.-C. et ses habitants réduits en esclavage."
      ],
      consensus: [
        "Cannes est l'une des plus grandes victoires tactiques de l'Antiquité.",
        "Hannibal n'a jamais reçu de renforts suffisants de Carthage.",
        "Carthage a été entièrement détruite en 146 av. J.-C."
      ],
      debats: [
        {
          question: "Pourquoi Hannibal n'a-t-il pas marché sur Rome après Cannes ?",
          positions: [
            { titre: "Une occasion manquée", texte: "Selon Tite-Live, son officier Maharbal lui aurait dit qu'il savait vaincre, mais pas profiter de la victoire.", qui: "Tite-Live, récit traditionnel" },
            { titre: "Un choix raisonnable", texte: "Sans machines de siège ni ravitaillement, attaquer une ville fortifiée et très peuplée était impossible. Hannibal comptait plutôt sur la défection des alliés de Rome.", qui: "La plupart des historiens militaires" }
          ],
          etat: "Les historiens jugent généralement qu'un siège de Rome était irréalisable."
        },
        {
          question: "Pourquoi Rome a-t-elle détruit Carthage en 146 ?",
          positions: [
            { titre: "La peur", texte: "La renaissance rapide de Carthage inquiétait les Romains, marqués par le traumatisme d'Hannibal.", qui: "Une partie des historiens" },
            { titre: "La cupidité et la politique intérieure", texte: "Des sénateurs voulaient s'emparer des terres africaines et éliminer un concurrent commercial ; la menace militaire était faible.", qui: "Richard Miles, historiens critiques" }
          ],
          etat: "Les historiens retiennent une combinaison de peur, d'intérêts et de luttes politiques à Rome."
        }
      ],
      moinsConnu: "La légende selon laquelle les Romains auraient semé du sel sur les ruines de Carthage n'apparaît dans aucune source antique : elle date du XIXe siècle.",
      evenements: [
        { annee: -237, titre: "Hamilcar Barca part pour l'Espagne", lieu: [37.6, -0.98] },
        { annee: -218, titre: "Hannibal franchit les Alpes", lieu: [45.2, 6.9] },
        { annee: -216, titre: "Victoire de Cannes", lieu: [41.3, 16.13] },
        { annee: -202, titre: "Défaite de Zama", lieu: [36.3, 9.45] },
        { annee: -146, titre: "Destruction de Carthage", lieu: [36.85, 10.32] }
      ],
      acteurs: [
        ["Hannibal Barca", "247-183 av. J.-C.", "Général de la deuxième guerre punique"],
        ["Hasdrubal le Beau", "mort en 221 av. J.-C.", "Fondateur de Carthagène"],
        ["Scipion l'Africain", "235-183 av. J.-C.", "Vainqueur de Zama"],
        ["Caton l'Ancien", "234-149 av. J.-C.", "Sénateur partisan de la destruction"],
        ["Massinissa", "vers 238-148 av. J.-C.", "Roi numide allié de Rome"]
      ]
    }
  ],
  lecons: [
    {
      titre: "Une puissance qui ne se défend qu'avec des mercenaires est fragile",
      texte: "Carthage confiait sa guerre à des soldats payés. Quand elle n'a plus pu les payer, après 241, ils se sont révoltés et ont failli la détruire. Rome, elle, mobilisait ses citoyens et ses alliés sans limite.",
      objection: "Les mercenaires d'Hannibal ont été d'une fidélité remarquable pendant quinze ans en Italie ; c'est surtout la capacité de Rome à reconstituer ses armées qui a fait la différence."
    },
    {
      titre: "Gagner des batailles ne suffit pas à gagner une guerre",
      texte: "Hannibal a remporté presque toutes ses batailles en Italie. Rome a refusé de négocier, évité l'affrontement et frappé ailleurs. Elle a gagné la guerre en perdant les batailles.",
      objection: "Cette lecture minimise le génie d'Hannibal et le rôle des hasards, comme la défaite et la mort de son frère Hasdrubal, qui lui apportait des renforts en 207."
    },
    {
      titre: "Les divisions internes affaiblissent face à l'ennemi",
      texte: "À Carthage, une partie du sénat, menée par Hannon le Grand, s'opposait aux guerres des Barcides et a peu soutenu Hannibal.",
      objection: "Ce récit vient surtout de sources romaines ; la logistique maritime, dominée par Rome, explique aussi le manque de renforts."
    }
  ]
});

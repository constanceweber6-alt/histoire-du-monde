HISTOIRE.ajouterPays({
  id: 'maurice',
  nom: 'Maurice',
  region: 'afrique-est',
  accroche: "Une île sans habitants jusqu'au XVIIe siècle, le dodo disparu, l'esclavage puis l'engagisme indien, une démocratie stable et le long combat pour récupérer les Chagos.",
  intro: "Maurice n'avait pas d'habitants avant l'arrivée des Européens. Néerlandais, Français puis Britanniques y ont fait venir des esclaves d'Afrique et de Madagascar, puis des centaines de milliers de travailleurs engagés venus d'Inde. De ce mélange est née une société multiculturelle, indépendante depuis 1968, souvent citée comme l'une des démocraties les plus stables d'Afrique. Le pays réclame depuis des décennies l'archipel des Chagos, détaché par le Royaume-Uni avant l'indépendance.",
  sources: "Auguste Toussaint, Histoire de l'île Maurice ; Vijayalakshmi Teelock, Mauritian History ; Richard Allen, Slaves, Freedmen and Indentured Laborers ; David Vine, Island of Shame.",
  phases: [
    {
      titre: "Une île sans habitants",
      debut: 1, fin: 1598,
      chapo: "L'île, volcanique et couverte de forêts, n'a jamais été habitée. Navigateurs arabes puis portugais la connaissent sans s'y installer.",
      recit: [
        "Maurice abrite une faune unique, sans grands prédateurs : tortues géantes, chauves-souris, oiseaux incapables de voler, dont le dodo. Des navigateurs arabes la connaissaient peut-être sous le nom de Dina Arobi.",
        "Les Portugais la visitent au début du XVIe siècle, mais n'y fondent aucun établissement durable. L'île sert d'escale occasionnelle pour se ravitailler en eau et en viande."
      ],
      consensus: [
        "Maurice n'avait pas de population humaine avant le XVIIe siècle.",
        "Sa faune avait évolué sans prédateurs terrestres.",
        "Les Portugais ont visité l'île sans la coloniser."
      ],
      debats: [
        {
          question: "Les navigateurs arabes connaissaient-ils Maurice ?",
          positions: [
            { titre: "Oui", texte: "Des cartes du début du XVIe siècle mentionnent des îles aux noms arabes dans la région, dont Dina Arobi, identifiée à Maurice.", qui: "Une partie des historiens" },
            { titre: "Ce n'est pas certain", texte: "L'identification des îles sur ces cartes est incertaine, et aucune trace archéologique de passage arabe n'a été trouvée.", qui: "Historiens prudents" }
          ],
          etat: "La connaissance arabe de l'île est probable mais non démontrée."
        }
      ],
      moinsConnu: "Le dodo, cousin des pigeons, ne pesait sans doute pas autant que le montrent les peintures anciennes, qui représentaient souvent des oiseaux captifs suralimentés.",
      evenements: [
        { annee: 1507, titre: "Passage de navigateurs portugais", lieu: [-20.2, 57.5] }
      ]
    },
    {
      titre: "Les Néerlandais et la fin du dodo",
      debut: 1598, fin: 1715,
      chapo: "Les Néerlandais baptisent l'île du nom de Maurice de Nassau, y installent quelques colons et esclaves, puis l'abandonnent en 1710.",
      recit: [
        "En 1598, une flotte néerlandaise débarque et nomme l'île d'après le prince Maurice de Nassau. Une petite colonie s'installe en 1638. Les Néerlandais exploitent le bois d'ébène, introduisent la canne à sucre, les cerfs de Java et des esclaves de Madagascar.",
        "Les rats, les cochons et les singes introduits ravagent la faune. Le dodo disparaît vers la fin du XVIIe siècle. Plusieurs révoltes et évasions d'esclaves ont lieu. Faute de rentabilité, les Néerlandais abandonnent l'île en 1710."
      ],
      consensus: [
        "Le nom de Maurice vient du prince Maurice de Nassau.",
        "Le dodo a disparu moins d'un siècle après l'arrivée des Européens.",
        "La colonie néerlandaise est restée petite et peu rentable."
      ],
      debats: [
        {
          question: "Qui a fait disparaître le dodo ?",
          positions: [
            { titre: "La chasse", texte: "Les marins ont massacré ces oiseaux incapables de voler et peu farouches.", qui: "Récit populaire" },
            { titre: "Les animaux introduits", texte: "Les rats, cochons et singes qui mangeaient les œufs et la destruction des forêts ont joué un rôle plus important que la chasse.", qui: "Biologistes et paléontologues" }
          ],
          etat: "Les scientifiques attribuent l'extinction surtout aux espèces introduites et à la destruction de l'habitat."
        }
      ],
      moinsConnu: "Des esclaves en fuite, les marrons, vivaient dans les forêts dès l'époque néerlandaise ; le morne Brabant, inscrit au patrimoine mondial, est devenu le symbole de leur résistance.",
      evenements: [
        { annee: 1598, titre: "Les Néerlandais nomment l'île Maurice", lieu: [-20.4, 57.7] },
        { annee: 1638, titre: "Première colonie néerlandaise", lieu: [-20.4, 57.7] },
        { annee: 1662, titre: "Dernière observation largement admise du dodo", lieu: [-20.3, 57.6] },
        { annee: 1710, titre: "Abandon de l'île par les Néerlandais", lieu: [-20.4, 57.7] }
      ]
    },
    {
      titre: "L'Isle de France",
      debut: 1715, fin: 1810,
      chapo: "Les Français s'installent et font de l'île, rebaptisée Isle de France, une base navale et une colonie de plantation reposant sur l'esclavage.",
      recit: [
        "Les Français prennent possession de l'île en 1715. Le gouverneur Mahé de La Bourdonnais, arrivé en 1735, fonde Port-Louis, développe le port, les routes et les plantations de canne à sucre. Des dizaines de milliers d'esclaves sont amenés de Madagascar, du Mozambique et d'Inde.",
        "L'île devient une base pour les corsaires qui attaquent les navires britanniques dans l'océan Indien, comme Robert Surcouf. Les colons refusent d'appliquer l'abolition de l'esclavage votée par la Révolution en 1794."
      ],
      consensus: [
        "La population de l'île est devenue majoritairement servile au XVIIIe siècle.",
        "Port-Louis a été fondé par Mahé de La Bourdonnais.",
        "L'abolition de 1794 n'a pas été appliquée à l'Isle de France."
      ],
      debats: [
        {
          question: "Paul et Virginie : roman de l'île ou vision coloniale ?",
          positions: [
            { titre: "Un mythe fondateur", texte: "Le roman de Bernardin de Saint-Pierre, publié en 1788, a rendu l'île célèbre en Europe et reste un élément du patrimoine mauricien.", qui: "Tradition littéraire" },
            { titre: "Une vision idéalisée", texte: "Le roman présente une nature paradisiaque et des esclaves dociles, en masquant la violence de la société esclavagiste.", qui: "Critiques postcoloniaux" }
          ],
          etat: "Les deux lectures coexistent, et le roman est aujourd'hui étudié aussi comme document sur le regard colonial."
        }
      ],
      moinsConnu: "Le jardin de Pamplemousses, l'un des plus anciens jardins botaniques de l'hémisphère sud, a été créé par Pierre Poivre, qui y acclimata des épices volées aux Néerlandais.",
      evenements: [
        { annee: 1715, titre: "Prise de possession française", lieu: [-20.16, 57.5] },
        { annee: 1735, titre: "Mahé de La Bourdonnais fonde Port-Louis", lieu: [-20.16, 57.5] },
        { annee: 1770, titre: "Pierre Poivre et le jardin de Pamplemousses", lieu: [-20.1, 57.58] },
        { annee: 1794, titre: "Refus d'appliquer l'abolition", lieu: [-20.16, 57.5] }
      ]
    },
    {
      titre: "Colonie britannique et engagisme",
      debut: 1810, fin: 1968,
      chapo: "Les Britanniques prennent l'île en 1810. Après l'abolition de l'esclavage, ils font venir des centaines de milliers de travailleurs engagés indiens.",
      recit: [
        "Après une victoire française à Grand Port en août 1810, les Britanniques s'emparent de l'île en décembre. Ils laissent aux colons leur langue, leur droit et leurs terres. L'esclavage est aboli en 1835, mais les planteurs reçoivent une indemnité, pas les anciens esclaves.",
        "Pour remplacer les esclaves, environ un demi-million de travailleurs engagés indiens arrivent entre 1834 et 1920, par l'Aapravasi Ghat de Port-Louis. Ils deviennent la majorité de la population. Au XXe siècle, le Parti travailliste de Seewoosagur Ramgoolam mène le pays vers l'indépendance. En 1965, le Royaume-Uni détache l'archipel des Chagos."
      ],
      consensus: [
        "Maurice a été le premier grand laboratoire de l'engagisme après l'abolition.",
        "Les descendants d'Indiens forment aujourd'hui la majorité de la population.",
        "L'archipel des Chagos a été détaché de Maurice avant l'indépendance."
      ],
      debats: [
        {
          question: "L'engagisme : travail libre ou « nouvel esclavage » ?",
          positions: [
            { titre: "Un nouvel esclavage", texte: "Contrats trompeurs, salaires dérisoires, punitions et interdiction de quitter les plantations : les conditions étaient proches de l'esclavage.", qui: "Hugh Tinker (A New System of Slavery, 1974)" },
            { titre: "Une migration contrainte mais différente", texte: "Les engagés avaient des contrats, pouvaient rentrer en Inde et beaucoup sont devenus propriétaires. Assimiler engagisme et esclavage efface la spécificité de la traite.", qui: "Marina Carter, Richard Allen" }
          ],
          etat: "Les historiens reconnaissent la dureté du système tout en le distinguant de l'esclavage."
        }
      ],
      moinsConnu: "Le détachement des Chagos en 1965 aurait été accepté par les dirigeants mauriciens en échange de l'indépendance et de trois millions de livres, une négociation que la Cour internationale de justice a jugée contrainte.",
      evenements: [
        { annee: 1810, titre: "Conquête britannique", lieu: [-20.16, 57.5] },
        { annee: 1835, titre: "Abolition de l'esclavage", lieu: [-20.16, 57.5] },
        { annee: 1849, titre: "Arrivée massive d'engagés indiens", lieu: [-20.16, 57.5] },
        { annee: 1937, titre: "Révoltes dans les plantations", lieu: [-20.25, 57.55] },
        { annee: 1965, titre: "Détachement des Chagos", lieu: [-7.3, 72.4] }
      ]
    },
    {
      titre: "Démocratie, essor économique et Chagos",
      debut: 1968, fin: 2026,
      chapo: "Indépendante en 1968, Maurice devient l'une des économies les plus prospères d'Afrique et une démocratie où l'alternance fonctionne. Elle obtient en 2025 un traité sur les Chagos, encore bloqué.",
      recit: [
        "Maurice devient indépendante le 12 mars 1968, après des émeutes entre communautés. Le pays diversifie son économie : zone franche textile, tourisme, finance. Il devient une république en 1992. Les dynasties Ramgoolam et Jugnauth alternent au pouvoir.",
        "La Cour internationale de justice juge en 2019 que le détachement des Chagos était illégal. Un traité signé en mai 2025 reconnaît la souveraineté mauricienne, avec le maintien de la base de Diego Garcia. Sa ratification britannique est suspendue en avril 2026 sous la pression américaine. Navin Ramgoolam, revenu au pouvoir fin 2024, multiplie les démarches."
      ],
      consensus: [
        "Maurice a connu des alternances pacifiques depuis l'indépendance.",
        "Les Chagossiens ont été expulsés de leurs îles entre 1967 et 1973.",
        "La CIJ a donné raison à Maurice en 2019."
      ],
      debats: [
        {
          question: "Le « miracle mauricien » : modèle ou exception ?",
          positions: [
            { titre: "Un modèle", texte: "Institutions solides, partage du pouvoir entre communautés et ouverture commerciale expliquent le succès, reproductible ailleurs.", qui: "Joseph Stiglitz, Arvind Subramanian, Banque mondiale" },
            { titre: "Une exception", texte: "Une petite île, des accès privilégiés au marché européen du sucre et du textile et une élite déjà formée ont joué un rôle difficile à reproduire. Les inégalités entre communautés restent fortes.", qui: "Économistes et sociologues critiques" }
          ],
          etat: "Le succès est largement reconnu, mais son caractère reproductible est discuté."
        }
      ],
      moinsConnu: "Les Chagossiens, expulsés vers Maurice et les Seychelles, ne sont pas d'accord entre eux : une partie de la diaspora installée au Royaume-Uni s'oppose au transfert de souveraineté à Maurice et réclame son propre droit au retour.",
      evenements: [
        { annee: 1968, titre: "Indépendance", lieu: [-20.16, 57.5] },
        { annee: 1971, titre: "Expulsion des derniers habitants de Diego Garcia", lieu: [-7.3, 72.4] },
        { annee: 1992, titre: "Proclamation de la République", lieu: [-20.16, 57.5] },
        { annee: 2019, titre: "Avis de la CIJ sur les Chagos", lieu: [52.08, 4.3] },
        { annee: 2025, titre: "Traité sur les Chagos", lieu: [-20.16, 57.5] },
        { annee: 2026, titre: "Ratification britannique suspendue", lieu: [-20.16, 57.5] }
      ]
    }
  ]
});

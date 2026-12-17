/* Photographies de la boutique, indexées par référence du catalogue. */
const photosProduits = [
  [
    "produit-casquette-01",
    "produit-casquette-02",
    "produit-casquette-03",
    "produit-casquette-04",
    "produit-casquette-05",
    "produit-casquette-06"
  ],
  [
    "produit-gourde-01",
    "produit-gourde-02",
    "produit-gourde-03"
  ],
  [
    "produit-sac-jute-01",
    "produit-sac-jute-02",
    "produit-sac-jute-03"
  ],
  [
    "produit-cendrier-01",
    "produit-cendrier-02",
    "produit-cendrier-03"
  ],
  [
    "produit-livre-01",
    "produit-livre-02",
    "produit-livre-03",
    "produit-livre-04"
  ],
  [
    "produit-stickers-01",
    "produit-stickers-02",
    "produit-stickers-03"
  ],
  [
    "produit-sac-filet-01",
    "produit-sac-filet-02",
    "produit-sac-filet-03"
  ],
  [
    "produit-tshirt-homme-01",
    "produit-tshirt-homme-02",
    "produit-tshirt-homme-03",
    "produit-tshirt-homme-04"
  ],
  [
    "produit-tshirt-femme-01",
    "produit-tshirt-femme-02",
    "produit-tshirt-femme-03",
    "produit-tshirt-femme-04"
  ],
  [
    "produit-tshirt-enfant-01",
    "produit-tshirt-enfant-02",
    "produit-tshirt-enfant-03",
    "produit-tshirt-enfant-04"
  ],
  ["produit-gourde-1l-01", "produit-gourde-1l-02", "produit-gourde-1l-03"],
  ["produit-tshirt-ocean-01", "produit-tshirt-ocean-02"]
];
const photoProduit = (id, index = 0, mini = false) => `../commun/${photosProduits[id][index]}${mini ? "-mini" : ""}.webp`;

// Prix et disponibilités non communiqués.
const nouveauxProduits = [
  ["Gourde 1 L – Vagues", null, "action", "bottle"],
  ["Tee-shirt blanc – Océan", null, "couleurs", "shirt"]
];
const estNouveauProduit = (id) => id >= 10 && id < 10 + nouveauxProduits.length;
const prixProduit = (prix) => prix === null ? "Prix à confirmer" : prix.toFixed(2).replace(".", ",") + " €";

// Textes produits FR/EN : bénéfices d’usage, sans caractéristiques non vérifiées.
const descriptionsProduits = [
  {
    "court": "Une casquette tricolore pour porter les couleurs du mouvement.",
    "description": "Affichez votre engagement au quotidien avec la casquette officielle Project Rescue Ocean. Sa visière bleu marine, son devant blanc brodé et son arrière en filet reprennent les couleurs du mouvement. Portez-la lors des collectes, en balade ou pour faire connaître les missions de l’association.",
    "details": "Casquette de type trucker, bleu marine et blanc, logo brodé et fermeture réglable. Tour de tête compatible et entretien : à confirmer."
  },
  {
    "court": "Une gourde réutilisable pour accompagner les sorties et les collectes.",
    "description": "Emportez votre boisson avec la gourde isotherme blanche Project Rescue Ocean. Son format nomade et son bouchon métallique en font un accessoire de tous les jours, au travail comme en extérieur. La réutiliser permet de limiter le recours aux bouteilles jetables.",
    "details": "Gourde isotherme blanche avec logo et bouchon métallique. Capacité, dimensions, durée de maintien en température et entretien : à confirmer."
  },
  {
    "court": "Un sac en toile de jute pour participer aux actions de dépollution.",
    "description": "Pensé pour accompagner les collectes de déchets, ce sac en toile de jute affiche le logo Project Rescue Ocean. Il permet de regrouper les déchets ramassés lors des opérations de nettoyage. Un accessoire qui rappelle que la protection du littoral commence par des gestes concrets.",
    "details": "Toile de jute, logo imprimé. Dimensions, capacité, charge maximale et entretien : à confirmer. Respectez les consignes de tri et de sécurité de chaque collecte."
  },
  {
    "court": "Un accessoire de poche pour éviter les mégots abandonnés.",
    "description": "Gardez les mégots éteints avec vous jusqu’à pouvoir les jeter dans un dispositif adapté. Ce cendrier de poche Project Rescue Ocean encourage un geste simple pour préserver les rues, les plages et les milieux aquatiques.",
    "details": "Cendrier de poche. Matière, dimensions et mode de nettoyage : à confirmer. N’y déposer que des mégots complètement éteints."
  },
  {
    "court": "Un livre pour éveiller les plus jeunes à la protection de l’océan.",
    "description": "Avec Ivy la Sirène, partagez un moment de lecture autour du monde marin. Le livre constitue un support pour ouvrir la discussion avec les enfants sur les océans et les gestes qui aident à les préserver. Une idée de cadeau pour transmettre l’engagement aux générations futures.",
    "details": "Livre illustré « Ivy la Sirène ». Âge conseillé, nombre de pages, format et informations d’édition : à confirmer."
  },
  {
    "court": "Des stickers pour faire voyager le message de l’association.",
    "description": "Personnalisez vos objets du quotidien avec les stickers Project Rescue Ocean. Ils permettent de rendre visible votre engagement et d’ouvrir la discussion autour de la protection du milieu marin. À utiliser sur des objets personnels et des surfaces adaptées.",
    "details": "Pack de stickers. Nombre exact, dimensions, matière et compatibilité avec les surfaces : à confirmer."
  },
  {
    "court": "Un sac filet pratique pour les sorties au bord de l’eau.",
    "description": "Emportez vos affaires de plage dans le sac filet Project Rescue Ocean. Son maillage laisse passer le sable et permet de transporter les accessoires du quotidien. Il accompagne les sorties au littoral et rappelle l’importance de ne rien laisser derrière soi.",
    "details": "Sac en filet. Composition, dimensions, charge maximale et entretien : à confirmer."
  },
  {
    "court": "Un tee-shirt blanc pour afficher son engagement au quotidien.",
    "description": "Portez les couleurs de Project Rescue Ocean avec ce tee-shirt blanc homme. Son identité graphique rend visible votre soutien lors des collectes, des événements associatifs ou dans la vie quotidienne. Associez-le à la casquette officielle pour prolonger le message du mouvement.",
    "details": "Tee-shirt blanc homme avec marquage Project Rescue Ocean. Composition, guide de tailles et entretien : à confirmer."
  },
  {
    "court": "Un tee-shirt blanc femme aux couleurs de Project Rescue Ocean.",
    "description": "Affichez votre appartenance au mouvement avec ce tee-shirt blanc femme. Il accompagne les activités du quotidien et les rendez-vous de l’association tout en mettant en avant son identité. Un vêtement pour faire connaître la cause au-delà des collectes.",
    "details": "Tee-shirt blanc femme avec marquage Project Rescue Ocean. Composition, guide de tailles et entretien : à confirmer."
  },
  {
    "court": "Un tee-shirt enfant pour partager les valeurs de protection de l’océan.",
    "description": "Faites découvrir l’engagement de Project Rescue Ocean aux plus jeunes avec ce tee-shirt blanc enfant. À porter lors des activités familiales ou associatives, il peut servir de point de départ pour parler des océans et des bons gestes au quotidien.",
    "details": "Tee-shirt blanc enfant avec marquage Project Rescue Ocean. Tailles, composition et entretien : à confirmer."
  },
  {
    "court": "Une gourde de 1 L au décor de vagues, pensée pour les sorties.",
    "description": "Découvrez la nouvelle gourde de 1 litre aux motifs marins de Project Rescue Ocean. Sa grande capacité accompagne les journées en extérieur et les collectes. Le mousqueton visible sur les visuels permet d’illustrer son format nomade. Un nouvel accessoire pour emporter sa boisson et privilégier la réutilisation.",
    "details": "Capacité : 1 L. Décor de vagues et logo ; mousqueton visible. Matière, dimensions, entretien et disponibilité à confirmer."
  },
  {
    "court": "Un nouveau tee-shirt blanc au motif marin, à découvrir de face et de dos.",
    "description": "Le nouveau tee-shirt Océan prolonge l’univers graphique de Project Rescue Ocean avec un visuel marin. Découvrez son design grâce aux photographies de face et de dos. Il permet d’afficher son attachement à la cause et de porter le message de protection des océans au quotidien.",
    "details": "Tee-shirt blanc, motif marin et marquage Project Rescue Ocean. Tailles, composition, entretien et disponibilité à confirmer."
  }
];

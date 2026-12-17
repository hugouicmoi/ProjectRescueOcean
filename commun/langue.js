// Traductions des textes du site. Les commentaires du code restent en français.
(() => {
  const dictionnaire = {
    "Une casquette tricolore pour porter les couleurs du mouvement.": "A tricolour cap to wear the movement’s colours.",
    "Affichez votre engagement au quotidien avec la casquette officielle Project Rescue Ocean. Sa visière bleu marine, son devant blanc brodé et son arrière en filet reprennent les couleurs du mouvement. Portez-la lors des collectes, en balade ou pour faire connaître les missions de l’association.": "Show your commitment every day with the official Project Rescue Ocean cap. Its navy visor, embroidered white front and mesh back reflect the movement’s colours. Wear it at cleanups, on walks or to raise awareness of the association’s work.",
    "Casquette de type trucker, bleu marine et blanc, logo brodé et fermeture réglable. Tour de tête compatible et entretien : à confirmer.": "Navy and white trucker cap, embroidered logo and adjustable closure. Suitable head circumference and care instructions to be confirmed.",
    "Une gourde réutilisable pour accompagner les sorties et les collectes.": "A reusable bottle for outings and cleanups.",
    "Emportez votre boisson avec la gourde isotherme blanche Project Rescue Ocean. Son format nomade et son bouchon métallique en font un accessoire de tous les jours, au travail comme en extérieur. La réutiliser permet de limiter le recours aux bouteilles jetables.": "Take your drink with you in the white Project Rescue Ocean insulated bottle. Its portable shape and metal cap make it an everyday accessory, at work or outdoors. Reusing it helps reduce reliance on disposable bottles.",
    "Gourde isotherme blanche avec logo et bouchon métallique. Capacité, dimensions, durée de maintien en température et entretien : à confirmer.": "White insulated bottle with logo and metal cap. Capacity, dimensions, temperature retention and care instructions to be confirmed.",
    "Un sac en toile de jute pour participer aux actions de dépollution.": "A jute bag for taking part in cleanup activities.",
    "Pensé pour accompagner les collectes de déchets, ce sac en toile de jute affiche le logo Project Rescue Ocean. Il permet de regrouper les déchets ramassés lors des opérations de nettoyage. Un accessoire qui rappelle que la protection du littoral commence par des gestes concrets.": "Designed for litter collection, this jute bag displays the Project Rescue Ocean logo. It can hold litter gathered during cleanup operations. An accessory that reminds us that coastal protection begins with practical action.",
    "Toile de jute, logo imprimé. Dimensions, capacité, charge maximale et entretien : à confirmer. Respectez les consignes de tri et de sécurité de chaque collecte.": "Jute fabric, printed logo. Dimensions, capacity, maximum load and care instructions to be confirmed. Follow each cleanup’s sorting and safety instructions.",
    "Un accessoire de poche pour éviter les mégots abandonnés.": "A pocket accessory to prevent discarded cigarette butts.",
    "Gardez les mégots éteints avec vous jusqu’à pouvoir les jeter dans un dispositif adapté. Ce cendrier de poche Project Rescue Ocean encourage un geste simple pour préserver les rues, les plages et les milieux aquatiques.": "Keep extinguished cigarette butts with you until you can dispose of them properly. This Project Rescue Ocean pocket ashtray encourages a simple action to protect streets, beaches and aquatic environments.",
    "Cendrier de poche. Matière, dimensions et mode de nettoyage : à confirmer. N’y déposer que des mégots complètement éteints.": "Pocket ashtray. Material, dimensions and cleaning instructions to be confirmed. Only place completely extinguished cigarette butts inside.",
    "Un livre pour éveiller les plus jeunes à la protection de l’océan.": "A book to introduce younger readers to ocean protection.",
    "Avec Ivy la Sirène, partagez un moment de lecture autour du monde marin. Le livre constitue un support pour ouvrir la discussion avec les enfants sur les océans et les gestes qui aident à les préserver. Une idée de cadeau pour transmettre l’engagement aux générations futures.": "Share a reading moment about the marine world with Ivy the Mermaid. The book can help start a conversation with children about the oceans and ways to protect them. A gift idea to pass on environmental commitment to future generations.",
    "Livre illustré « Ivy la Sirène ». Âge conseillé, nombre de pages, format et informations d’édition : à confirmer.": "Illustrated book “Ivy the Mermaid”. Recommended age, page count, format and publishing details to be confirmed.",
    "Des stickers pour faire voyager le message de l’association.": "Stickers to spread the association’s message.",
    "Personnalisez vos objets du quotidien avec les stickers Project Rescue Ocean. Ils permettent de rendre visible votre engagement et d’ouvrir la discussion autour de la protection du milieu marin. À utiliser sur des objets personnels et des surfaces adaptées.": "Personalise everyday belongings with Project Rescue Ocean stickers. They make your commitment visible and can spark conversations about marine protection. Use on personal belongings and suitable surfaces.",
    "Pack de stickers. Nombre exact, dimensions, matière et compatibilité avec les surfaces : à confirmer.": "Sticker pack. Exact quantity, dimensions, material and surface compatibility to be confirmed.",
    "Un sac filet pratique pour les sorties au bord de l’eau.": "A practical mesh bag for days by the water.",
    "Emportez vos affaires de plage dans le sac filet Project Rescue Ocean. Son maillage laisse passer le sable et permet de transporter les accessoires du quotidien. Il accompagne les sorties au littoral et rappelle l’importance de ne rien laisser derrière soi.": "Carry your beach essentials in the Project Rescue Ocean mesh bag. Its mesh lets sand pass through and helps carry everyday accessories. It accompanies coastal outings and reminds us to leave nothing behind.",
    "Sac en filet. Composition, dimensions, charge maximale et entretien : à confirmer.": "Mesh bag. Composition, dimensions, maximum load and care instructions to be confirmed.",
    "Un tee-shirt blanc pour afficher son engagement au quotidien.": "A white T-shirt to show your commitment every day.",
    "Portez les couleurs de Project Rescue Ocean avec ce tee-shirt blanc homme. Son identité graphique rend visible votre soutien lors des collectes, des événements associatifs ou dans la vie quotidienne. Associez-le à la casquette officielle pour prolonger le message du mouvement.": "Wear Project Rescue Ocean’s colours with this men’s white T-shirt. Its graphic identity makes your support visible at cleanups, association events or in everyday life. Pair it with the official cap to carry the movement’s message further.",
    "Tee-shirt blanc homme avec marquage Project Rescue Ocean. Composition, guide de tailles et entretien : à confirmer.": "Men’s white T-shirt with Project Rescue Ocean branding. Composition, size guide and care instructions to be confirmed.",
    "Un tee-shirt blanc femme aux couleurs de Project Rescue Ocean.": "A women’s white T-shirt in Project Rescue Ocean colours.",
    "Affichez votre appartenance au mouvement avec ce tee-shirt blanc femme. Il accompagne les activités du quotidien et les rendez-vous de l’association tout en mettant en avant son identité. Un vêtement pour faire connaître la cause au-delà des collectes.": "Show your connection to the movement with this women’s white T-shirt. It accompanies everyday activities and association events while showcasing its identity. A garment to raise awareness beyond cleanup activities.",
    "Tee-shirt blanc femme avec marquage Project Rescue Ocean. Composition, guide de tailles et entretien : à confirmer.": "Women’s white T-shirt with Project Rescue Ocean branding. Composition, size guide and care instructions to be confirmed.",
    "Un tee-shirt enfant pour partager les valeurs de protection de l’océan.": "A children’s T-shirt to share the values of ocean protection.",
    "Faites découvrir l’engagement de Project Rescue Ocean aux plus jeunes avec ce tee-shirt blanc enfant. À porter lors des activités familiales ou associatives, il peut servir de point de départ pour parler des océans et des bons gestes au quotidien.": "Introduce younger generations to Project Rescue Ocean’s commitment with this children’s white T-shirt. Wear it during family or association activities to start conversations about oceans and positive everyday habits.",
    "Tee-shirt blanc enfant avec marquage Project Rescue Ocean. Tailles, composition et entretien : à confirmer.": "Children’s white T-shirt with Project Rescue Ocean branding. Sizes, composition and care instructions to be confirmed.",
    "Une gourde de 1 L au décor de vagues, pensée pour les sorties.": "A 1 L bottle with wave artwork, designed for outings.",
    "Découvrez la nouvelle gourde de 1 litre aux motifs marins de Project Rescue Ocean. Sa grande capacité accompagne les journées en extérieur et les collectes. Le mousqueton visible sur les visuels permet d’illustrer son format nomade. Un nouvel accessoire pour emporter sa boisson et privilégier la réutilisation.": "Discover the new one-litre Project Rescue Ocean bottle with ocean artwork. Its large capacity accompanies outdoor days and cleanups. The carabiner shown in the photos illustrates its portable design. A new accessory for carrying your drink and choosing reuse.",
    "Capacité : 1 L. Décor de vagues et logo ; mousqueton visible. Matière, dimensions, entretien et disponibilité à confirmer.": "Capacity: 1 L. Wave artwork and logo; carabiner shown. Material, dimensions, care and availability to be confirmed.",
    "Un nouveau tee-shirt blanc au motif marin, à découvrir de face et de dos.": "A new white T-shirt with ocean artwork, shown front and back.",
    "Le nouveau tee-shirt Océan prolonge l’univers graphique de Project Rescue Ocean avec un visuel marin. Découvrez son design grâce aux photographies de face et de dos. Il permet d’afficher son attachement à la cause et de porter le message de protection des océans au quotidien.": "The new Ocean T-shirt extends Project Rescue Ocean’s graphic universe with marine artwork. Explore its design through the front and back photographs. It expresses your connection to the cause and carries the message of ocean protection into everyday life.",
    "Tee-shirt blanc, motif marin et marquage Project Rescue Ocean. Tailles, composition, entretien et disponibilité à confirmer.": "White T-shirt with ocean artwork and Project Rescue Ocean branding. Sizes, composition, care and availability to be confirmed.",

    "SOUTENIR LE MOUVEMENT / 01": "SUPPORT THE MOVEMENT / 01",
    "L’OCÉAN A": "THE OCEAN",
    "BESOIN DE ": "NEEDS ",
    "NOUS.": "US.",
    "Chaque don soutient les actions de protection des océans, de dépollution et de sensibilisation de Project Rescue Ocean.": "Every donation supports Project Rescue Ocean’s ocean protection, cleanup and awareness initiatives.",
    "Un geste aujourd’hui. Un océan plus propre demain.": "An action today. A cleaner ocean tomorrow.",
    "VOTRE ENGAGEMENT": "YOUR COMMITMENT",
    "Faites la différence.": "Make a difference.",
    "Choisissez le montant de votre don.": "Choose your donation amount.",
    "Choisissez la fréquence et le montant de votre don.": "Choose the frequency and amount of your donation.",
    "Fréquence du don": "Donation frequency",
    "Montant du don": "Donation amount",
    "Don mensuel": "Monthly donation",
    "Votre don mensuel": "Your monthly donation",
    " / mois": " / month",
    "Le montant choisi sera prélevé chaque mois jusqu’à résiliation. Vous pouvez arrêter votre don à tout moment.": "Your chosen amount will be charged each month until cancelled. You can stop your donation at any time.",
    "Gérer mon don mensuel": "Manage my monthly donation",
    "Don ponctuel": "One-time donation",
    "Montants proposés": "Suggested amounts",
    "Montant libre (€)": "Custom amount (€)",
    "Votre don": "Your donation",
    "Continuer vers le paiement": "Continue to payment",
    "Confirmer mon don": "Confirm my donation",
    "Vérifier mon paiement": "Check my payment",
    "Merci pour votre générosité !": "Thank you for your generosity!",
    "Retour à l’accueil": "Back to home",
    "Paiement sécurisé par Stripe": "Secure payment by Stripe",
    "Activez JavaScript pour faire un don.": "Enable JavaScript to donate.",
    "Ensemble, agissons.": "Together, let’s act.",
    "Dépolluer": "Clean up",
    "Sensibiliser": "Raise awareness",
    "Mobiliser": "Mobilise",
    "Soutenir les opérations de collecte de déchets et la mobilisation des bénévoles.": "Support waste collection and volunteer mobilisation.",
    "Transmettre les bons gestes et sensibiliser les jeunes générations à la protection de l’océan.": "Share good practices and teach younger generations about ocean protection.",
    "Accompagner le mouvement et les actions locales pour un environnement plus propre.": "Support the movement and local actions for a cleaner environment.",

    "Gardons le cap.": "Stay the course.",
    "Ensemble.": "Together.",
    "Recevez les actualités de l’association, nos prochaines collectes et des idées pour protéger l’océan au quotidien.": "Get association news, upcoming cleanups and ideas for protecting the ocean every day.",
    "Votre adresse e-mail": "Your email address",
    "S’inscrire": "Subscribe",
    "J’accepte de recevoir la newsletter de Project Rescue Ocean.": "I agree to receive the Project Rescue Ocean newsletter.",
    "Activez JavaScript pour vous inscrire.": "Enable JavaScript to subscribe.",
    "Désinscription à tout moment.": "Unsubscribe at any time.",
    "Politique de confidentialité": "Privacy policy",
    "Finalisez vos achats sur la boutique officielle. Les articles devront y être sélectionnés.": "Complete your purchases in the official shop. Select your items there.",
    "Nos actions": "Our actions",
    "Nous rejoindre": "Join us",
    Actualités: "News",
    Boutique: "Shop",
    "Faire un don": "Donate",
    "Actions de dépollution": "Cleanup operations",
    "Bénévoles mobilisés": "Volunteers mobilised",
    "Tonnes collectées": "Tonnes collected",
    "Enfants sensibilisés": "Children educated",
    "Rejoindre le mouvement": "Join the movement",
    "DÉFILER POUR PLONGER": "SCROLL TO DIVE",
    "L’OCÉAN NOUS UNIT.": "THE OCEAN UNITES US.",
    "Association reconnue d’intérêt général, accréditée Club pour l’UNESCO et agréée par le ministère de l’Éducation nationale et de la Jeunesse.":
      "Public-interest association, accredited as a UNESCO Club and approved by the French Ministry of Education and Youth.",
    "Notre mission": "Our mission",
    Accueil: "Home",
    Panier: "Cart",
    "JOURNAL DE BORD": "LOGBOOK",
    "Remonter la ligne": "Reel in the line",
    "LE STAND SOLIDAIRE": "THE CHARITY STALL",
    "LA BOUTIQUE SOLIDAIRE": "THE CHARITY SHOP",
    "Un engagement qui se porte.": "Wear your commitment.",
    "Bienvenue sur notre stand. Chaque achat soutient la protection des océans.":
      "Welcome to our stall. Every purchase supports ocean protection.",
    "Découvrir le stand": "Explore the stall",
    "PASSER À L’ACTION": "TAKE ACTION",
    "À vos filets.": "Get your nets ready.",
    "Gourdes, sacs de collecte et accessoires pour agir au quotidien.":
      "Bottles, collection bags and accessories for everyday action.",
    "Voir les équipements": "Explore the equipment",
    "PORTER NOS COULEURS": "WEAR OUR COLOURS",
    "Le changement se porte.": "Wear the change.",
    "Casquettes et tee-shirts aux couleurs de Project Rescue Ocean.":
      "Caps and T-shirts in Project Rescue Ocean colours.",
    "Découvrir la collection": "Explore the collection",
    SENSIBILISER: "RAISE AWARENESS",
    "Des idées à partager.": "Ideas worth sharing.",
    "Livres et stickers pour transmettre l’envie de protéger l’océan.":
      "Books and stickers to inspire ocean protection.",
    "Explorer les produits": "Explore products",
    "ACHETER UTILE": "SHOP WITH PURPOSE",
    "À quoi sert votre argent ?": "Where does your money go?",
    "Vos achats soutiennent les missions de protection des océans et de sensibilisation de l’association.":
      "Your purchases support our ocean protection and education missions.",
    "Découvrir les actions": "Explore our actions",
    "VOTRE IMPACT": "YOUR IMPACT",
    "Trois façons d’agir.": "Three ways to take action.",
    "Collecter les déchets": "Collect waste",
    "Soutenir les nettoyages de plage avec nos bénévoles.":
      "Support beach cleanups with our volunteers.",
    "Éduquer les enfants": "Educate children",
    "Contribuer à la Rescue Ocean Academy.":
      "Support the Rescue Ocean Academy.",
    "Déployer des Cleanup Box": "Deploy Cleanup Boxes",
    "Participer au déploiement des équipements de collecte.":
      "Help deploy waste collection equipment.",
    "UN OBJECTIF COMMUN": "A SHARED GOAL",
    "de kilos.": "kilograms.",
    "Un objectif de déchets collectés. Ensemble, aidons-nous à y arriver.":
      "A waste collection goal. Together, we can reach it.",
    "Découvrir toute la collection": "Explore the full collection",
    "Sac de collecte": "Collection bag",
    "Tee-shirt Homme": "Men’s T-shirt",
    "Ivy la Sirène": "Ivy the Mermaid",
    "TOUTE LA COLLECTION.": "THE FULL COLLECTION.",
    Tous: "All",
    "Passer à l’action": "Take action",
    "Porter nos couleurs": "Wear our colours",
    Sensibiliser: "Raise awareness",
    "Votre panier": "Your cart",
    "Accéder à la boutique officielle": "Visit the official shop",
    "Produit — Project Rescue Ocean": "Product — Project Rescue Ocean",
    "Retour à la boutique": "Back to the shop",
    Quantité: "Quantity",
    "Ajouter au panier": "Add to cart",
    "Informations produit": "Product information",
    "Retrouvez les caractéristiques, les disponibilités et les photos sur la boutique officielle.":
      "Find product specifications, availability and photos in the official shop.",
    "Livraison et retours": "Shipping and returns",
    "Consultez les conditions de livraison et de retour sur la boutique officielle.":
      "Check the official shop for terms.",
    "UN ACHAT QUI A DU SENS": "A PURCHASE WITH PURPOSE",
    "Votre achat fait avancer les choses.": "Your purchase makes a difference.",
    "Les achats solidaires soutiennent les missions de Project Rescue Ocean.":
      "Charity purchases support Project Rescue Ocean’s missions.",
    Dépolluer: "Clean up",
    "Les opérations de nettoyage avec les bénévoles.":
      "Cleanup operations with volunteers.",
    "La Rescue Ocean Academy et l’éducation des enfants.":
      "The Rescue Ocean Academy and children’s education.",
    Équiper: "Equip",
    "Le déploiement des Cleanup Box.": "Deployment of Cleanup Boxes.",
    "À découvrir aussi.": "You may also like.",
    "Moins de bla-bla. Plus d’actions.": "Less talk. More action.",
    Fermer: "Close",
    "Depuis 2015": "Since 2015",
    "Une vague de": "A wave of",
    "changement.": "change.",
    "Protéger les océans. Agir ensemble.": "Protect the oceans. Act together.",
    "Notre histoire": "Our story",
    "L’océan": "The ocean",
    "nous unit.": "unites us.",
    "Née à Béziers en 2015, l’association fédère un mouvement citoyen à travers 55 antennes dans le monde.":
      "Founded in Béziers in 2015, the association brings together a citizen movement across 55 branches worldwide.",
    "Découvrir notre mission": "Discover our mission",
    "Le constat": "The challenge",
    "Sous la surface,": "Beneath the surface,",
    "l’urgence.": "an urgent challenge.",
    "Chaque année, environ 10 millions de tonnes de plastique rejoignent les océans.":
      "Around 10 million tonnes of plastic enter the oceans every year.",
    "Agir sur": "Taking action",
    "le terrain.": "on the ground.",
    "Sur les plages, au bord des rivières et en ville, les bénévoles retirent les déchets avant qu’ils ne gagnent la mer.":
      "On beaches, riverbanks and in cities, volunteers remove waste before it reaches the sea.",
    "Participer à une collecte": "Join a cleanup",
    Éduquer: "Educate",
    "L’avenir": "The future",
    "s’apprend.": "starts with learning.",
    "La Rescue Ocean Academy sensibilise gratuitement les enfants dans les écoles.":
      "The Rescue Ocean Academy provides free ocean education in schools.",
    "Découvrir l’Academy": "Discover the Academy",
    Mobiliser: "Mobilise",
    "Des moyens": "Tools",
    "pour agir.": "for action.",
    "Les Cleanup Box fournissent le matériel nécessaire aux collectes autonomes. Écoles, entreprises et collectivités peuvent les parrainer.":
      "Cleanup Boxes provide equipment for independent cleanups. Schools, businesses and local authorities can sponsor them.",
    "Découvrir les Cleanup Box": "Discover Cleanup Boxes",
    "Notre impact": "Our impact",
    "Ensemble,": "Together,",
    "on change la donne.": "we make a difference.",
    "Des résultats concrets, grâce à une mobilisation collective.":
      "Real results through collective action.",
    "Voir les actions": "See our actions",
    "Cap sur 2030": "Towards 2030",
    Aller: "Going",
    "plus loin.": "further.",
    "Poursuivre les collectes, amplifier la sensibilisation et développer le réseau d’antennes.":
      "Continue cleanups, expand education and grow our network of branches.",
    "Découvrir nos objectifs": "Discover our goals",
    "S’engager": "Get involved",
    "À chacun sa": "Everyone has a",
    "façon d’agir.": "way to help.",
    "Participer à une collecte, ouvrir une antenne, devenir membre ou soutenir les programmes éducatifs.":
      "Join a cleanup, open a branch, become a member or support education programmes.",
    "Agir avec nous": "Act with us",
    "Boutique solidaire": "Charity shop",
    "Un engagement": "A commitment",
    "qui se porte.": "you can wear.",
    "Portez nos couleurs et soutenez les missions de l’association.":
      "Wear our colours and support our missions.",
    "Retour à la surface": "Back to the surface",
    "Moins de bla-bla.": "Less talk.",
    "Plus d’actions.": "More action.",
    "Ensemble, protégeons les océans.": "Together, let’s protect the oceans.",
    REMONTÉE: "ASCENT",
    "Commencer la plongée": "Start the dive",
    "10 MILLIONS": "10 MILLION",
    "DE TONNES": "TONNES",
    "de plastique rejoignent les océans chaque année, environ.":
      "of plastic enter the oceans every year, approximately.",
    "Le constat · poursuivre la plongée": "The challenge · keep diving",
    "Comprendre aujourd’hui. Protéger demain.":
      "Understand today. Protect tomorrow.",
    "Organiser une collecte autonome avec du matériel adapté.":
      "Organise an independent cleanup with suitable equipment.",
    "Mobiliser une école, une entreprise ou une collectivité.":
      "Involve a school, business or local authority.",
    Collecter: "Collect",
    Parrainer: "Sponsor",
    "Choisissez une action.": "Choose an action.",
    "Devenir bénévole": "Become a volunteer",
    "Devenir membre": "Become a member",
    "Devenir partenaire": "Become a partner",
    "Choisissez un montant indicatif.": "Choose an indicative amount.",
    "Accéder au don": "Go to donation",
    "Montant souhaité :": "Desired amount:",
    "à renseigner sur le site officiel.":
      "enter this amount on the official website.",
    "Nouveautés": "New arrivals",
    "Nouveauté": "New",
    "Gourde 1 L – Vagues": "1 L bottle – Waves",
    "Tee-shirt blanc – Océan": "White T-shirt – Ocean",
    "Prix à confirmer": "Price to be confirmed",
    "Disponibilité à confirmer": "Availability to be confirmed",
    "Découvrir le produit": "Explore the product",
    "Gourde de 1 litre au décor marin, avec logo Project Rescue Ocean et mousqueton visible sur les visuels.": "1-litre bottle with ocean artwork, Project Rescue Ocean logo and a carabiner shown in the photos.",
    "Tee-shirt blanc avec motif marin et logo Project Rescue Ocean. Découvrez les vues fournies de l’avant et du dos.": "White T-shirt with ocean artwork and Project Rescue Ocean logo. Explore the supplied front and back views.",
    "Prix, caractéristiques et disponibilité à confirmer avant la mise en vente.": "Price, specifications and availability to be confirmed before sale.",
    "Capacité : 1 L. Matière, dimensions et entretien à confirmer.": "Capacity: 1 L. Material, dimensions and care instructions to be confirmed.",
    "Tailles, composition et entretien à confirmer.": "Sizes, material and care instructions to be confirmed.",
    "Les conditions de livraison et de retour seront précisées avant la mise en vente.": "Shipping and return conditions will be confirmed before sale.",
    "Casquette officielle": "Official cap",
    "Gourde isotherme": "Insulated bottle",
    "Sac de collecte en jute": "Jute collection bag",
    "Cendrier de poche": "Pocket ashtray",
    "Livre « Ivy la Sirène »": "Book « Ivy the Mermaid »",
    "Pack Stickers": "Sticker pack",
    "Sac filet de plage": "Beach mesh bag",
    "Tee-shirt blanc Homme": "Men’s white T-shirt",
    "Tee-shirt blanc Femme": "Women’s white T-shirt",
    "Tee-shirt blanc Enfant": "Children’s white T-shirt",
    "Photos du produit": "Product photos",
    "Afficher la photo": "Show photo",
    "ILLUSTRATION": "ILLUSTRATION",
    Taille: "Size",
    "Choisir une taille": "Choose a size",
    "Votre panier est vide.": "Your cart is empty.",
    Ajouté: "Added",
    "Départ du stand solidaire": "Departure from the charity stall",
    "Un filet chargé de déchets": "A net full of waste",
    "Une collection remonte à bord": "A collection comes aboard",
    "Un livre pour les générations futures": "A book for future generations",
    "Le coffre des achats solidaires": "The charity treasure chest",
    "Du matériel pour les bénévoles": "Equipment for volunteers",
    "Cap sur un océan plus propre": "Heading for a cleaner ocean",
    "Prise remontée": "Catch reeled in",
    "LE STAND": "THE STALL",
    "Illustration": "Illustration",
    "un achat solidaire pour soutenir les actions de protection de l’océan.":
      "a charity purchase supporting ocean protection.",
    "Choisissez une taille.": "Choose a size.",
    "Produit ajouté au panier.": "Product added to cart.",
    Découvrir: "Explore",
    "Son : activé": "Sound: on",
    "Son : désactivé": "Sound: off",
    "Son indisponible": "Sound unavailable",
    Chapitres: "Chapters",
    "LA SIRÈNE": "THE MERMAID",
    "Le stand solidaire": "The charity stall",
  };
  const cles = Object.keys(dictionnaire).sort((a, b) => b.length - a.length);
  const motif = new RegExp(
    cles.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "g",
  );
  let langue = "fr";
  try {
    langue = localStorage.getItem("pro-langue") === "en" ? "en" : "fr";
  } catch {}
  document.documentElement.lang = langue;
  // Traduit les textes sans modifier les liens ni les animations.
  function traduire(s) {
    return s.replace(motif, (m) => dictionnaire[m]);
  }
  function texte(n) {
    if (n.parentElement?.closest("script,style,#langue-pro")) return;
    const v = traduire(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
  function parcourir(n) {
    if (n.nodeType === 3) {
      texte(n);
      return;
    }
    if (n.nodeType !== 1 || n.closest("script,style,#langue-pro")) return;
    for (const a of ["aria-label", "title", "placeholder", "alt"]) {
      if (n.hasAttribute(a)) n.setAttribute(a, traduire(n.getAttribute(a)));
    }
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) texte(w.currentNode);
    n.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(
      (e) => {
        for (const a of ["aria-label", "title", "placeholder", "alt"])
          if (e.hasAttribute(a)) e.setAttribute(a, traduire(e.getAttribute(a)));
      },
    );
  }
  // Le choix est enregistré pour les autres pages.
  const select = document.createElement("select");
  select.id = "langue-pro";
  select.setAttribute("aria-label", "Language / Langue");
  select.innerHTML =
    '<option value="fr">FR</option><option value="en">EN</option>';
  select.value = langue;
  (
    document.querySelector("header nav") || document.querySelector("header")
  )?.append(select);
  select.addEventListener("change", () => {
    try {
      localStorage.setItem("pro-langue", select.value);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", select.value);
    location.href = url.href;
  });
  const choix = new URLSearchParams(location.search).get("lang");
  if (choix === "en" || choix === "fr") {
    langue = choix;
    select.value = choix;
    document.documentElement.lang = choix;
  }
  if (langue === "en") {
    parcourir(document.documentElement);
    // Traduit aussi le panier, les chapitres et les messages ajoutés en JavaScript.
    new MutationObserver((liste) => {
      for (const m of liste) {
        if (m.type === "characterData") texte(m.target);
        else for (const n of m.addedNodes) parcourir(n);
      }
    }).observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }
})();

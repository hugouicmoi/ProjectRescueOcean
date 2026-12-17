// Raccourci pour récupérer les éléments HTML et accéder au canvas.

const $ = (s) => document.querySelector(s),
  c = $("canvas"),
  g = c.getContext("2d");

// Dimensions du canvas, progression du scroll et progression lissée.

let w,
  h,
  p = 0,
  s = 0;

// Contenu de chaque section : numéro, titre, texte, bouton et lien.

const chapters = [
  [
    "01 / Depuis 2015",
    "Une vague de\nchangement.",
    "Protéger les océans. Agir ensemble.",
    "Rejoindre le mouvement",
    "agir-avec-project-rescue-ocean/",
  ],
  [
    "02 / Notre histoire",
    "L’océan\nnous unit.",
    "Née à Béziers en 2015, l’association fédère un mouvement citoyen à travers 55 antennes dans le monde.",
    "Découvrir notre mission",
    "notre-mission/",
  ],
  [
    "03 / Le constat",
    "Sous la surface,\nl’urgence.",
    "Chaque année, environ 10 millions de tonnes de plastique rejoignent les océans.",
    "",
    "",
  ],
  [
    "04 / Dépolluer",
    "Agir sur\nle terrain.",
    "Sur les plages, au bord des rivières et en ville, les bénévoles retirent les déchets avant qu’ils ne gagnent la mer.",
    "Participer à une collecte",
    "nettoyage-de-plage/",
  ],
  [
    "05 / Éduquer",
    "L’avenir\ns’apprend.",
    "La Rescue Ocean Academy sensibilise gratuitement les enfants dans les écoles.",
    "Découvrir l’Academy",
    "la-rescue-ocean-academy/",
  ],
  [
    "06 / Mobiliser",
    "Des moyens\npour agir.",
    "Les Cleanup Box fournissent le matériel nécessaire aux collectes autonomes. Écoles, entreprises et collectivités peuvent les parrainer.",
    "Découvrir les Cleanup Box",
    "2023/01/01/cleanup-box-project-2/",
  ],
  [
    "07 / Notre impact · 2026",
    "Ensemble,\non change la donne.",
    "Des résultats concrets, grâce à une mobilisation collective.",
    "Voir les actions",
    "nettoyage-de-plage/",
  ],
  [
    "08 / Cap sur 2030",
    "Aller\nplus loin.",
    "Poursuivre les collectes, amplifier la sensibilisation et développer le réseau d’antennes.",
    "Découvrir nos objectifs",
    "notre-mission/",
  ],
  [
    "09 / S’engager",
    "À chacun sa\nfaçon d’agir.",
    "Participer à une collecte, ouvrir une antenne, devenir membre ou soutenir les programmes éducatifs.",
    "Agir avec nous",
    "agir-avec-project-rescue-ocean/",
  ],
  [
    "10 / Boutique solidaire",
    "Un engagement\nqui se porte.",
    "Portez nos couleurs et soutenez les missions de l’association.",
    "Découvrir la collection",
    "boutique/",
  ],
  [
    "11 / Retour à la surface",
    "Moins de bla-bla.\nPlus d’actions.",
    "Ensemble, protégeons les océans.",
    "Faire un don",
    "faire-un-don/",
  ],
];

// Adapte le canvas à la taille de la fenêtre.

function resize() {
  w = c.width = innerWidth;
  h = c.height = innerHeight;
}
resize();
addEventListener("resize", resize);

// Positions aléatoires des particules et des poissons.

const pts = Array.from({ length: 220 }, () => [
  Math.random(),
  Math.random(),
  Math.random(),
]);

// Fonction appelée à chaque image pour animer la scène.

function frame(t) {
  // Calcule la progression du scroll entre 0 et 1.
  p = Math.min(1, scrollY / Math.max(1, $("main").offsetHeight - innerHeight));
  // Lisse le scroll pour éviter les mouvements brusques.
  s += (p - s) * 0.08;
  // Calcule la profondeur, le chapitre actuel et la transition du texte.
  let d = Math.sin(s * Math.PI);
  window.sonScene?.(s, d);
  let q = s * (chapters.length - 1),
    i = Math.min(chapters.length - 1, Math.round(q)),
    f = q - i;
  // Change la couleur de l’eau selon la profondeur.
  let grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(
    0,
    `rgb(${Math.round(105 - 87 * d)},${Math.round(183 - 148 * d)},${Math.round(216 - 153 * d)})`,
  );
  grad.addColorStop(1, d > 0.65 ? "#12233F" : "#003A5A");
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  // Distance parcourue et temps écoulé pour animer le décor.
  let travel = s * 18 * h,
    clock = t * 0.001,
    sy = h * (0.12 - d * 1.6);
  // Fait réapparaître les éléments de l’autre côté du décor.
  const wrap = (v, m) => ((v % m) + m) % m;
  // Les courants avancent à des vitesses différentes pour donner de la profondeur.
  for (let layer = 0; layer < 3; layer++) {
    let speed = 0.16 + layer * 0.23;
    g.save();
    g.globalAlpha = (0.1 + layer * 0.035) * (1 - d * 0.65);
    g.strokeStyle = "#8cd9e5";
    g.lineWidth = 1 + layer;
    for (let j = 0; j < 13; j++) {
      let y = wrap((j * h) / 7 - travel * speed - clock * 8, h * 1.8) - h * 0.4;
      g.beginPath();
      for (let x = -30; x < w + 30; x += 14) {
        let yy =
          y +
          Math.sin((x + travel * 0.32 * speed) * 0.008 + j * 2 + clock * 0.45) *
            19 +
          Math.sin(x * 0.021 + clock * 0.7 + j) * 5;
        if (x === -30) g.moveTo(x, yy);
        else g.lineTo(x, yy);
      }
      g.stroke();
    }
    g.restore();
  }
  // Dessine la surface de l’eau quand elle est visible.
  if (sy > -100) {
    let sky = g.createLinearGradient(0, 0, 0, Math.max(1, sy + 80));
    sky.addColorStop(0, "#e1f3f5");
    sky.addColorStop(1, "#73c2d3");
    g.fillStyle = sky;
    g.beginPath();
    g.moveTo(0, 0);
    for (let x = 0; x <= w + 10; x += 10)
      g.lineTo(
        x,
        sy +
          Math.sin(x * 0.012 + clock * 1.3) * 13 +
          Math.sin(x * 0.028 - clock) * 5,
      );
    g.lineTo(w, 0);
    g.fill();
  }
  // Ajoute les rayons de lumière qui traversent l’eau.
  g.globalCompositeOperation = "screen";
  for (let j = 0; j < 11; j++) {
    let x =
      wrap(
        (w * j) / 10 - travel * 0.13 + Math.sin(clock * 0.23 + j) * 45,
        w * 1.5,
      ) -
      w * 0.25;
    let a = g.createLinearGradient(0, 0, 0, h);
    a.addColorStop(0, `rgba(155,230,240,${0.17 * (1 - d)})`);
    a.addColorStop(1, "transparent");
    g.fillStyle = a;
    g.beginPath();
    g.moveTo(x, -20);
    g.lineTo(x + w * 0.16, h);
    g.lineTo(x + w * 0.31, h);
    g.closePath();
    g.fill();
  }
  // Déplace les particules selon leur profondeur.
  for (let [x, y, z] of pts) {
    let yy = wrap(y * h - travel * (0.4 + z * 0.8) - clock * 8 * (1 + z), h);
    let xx = wrap(
      x * w -
        travel * (0.12 + z * 0.32) -
        clock * (3 + z * 9) +
        Math.sin(clock + y * 20) * 12,
      w,
    );
    g.fillStyle = `rgba(190,230,235,${0.1 + z * 0.38})`;
    g.beginPath();
    g.arc(xx, yy, 0.5 + z * 2.2, 0, 7);
    g.fill();
  }
  g.globalCompositeOperation = "source-over";
  // Dessin et déplacement des poissons.
  for (let j = 0; j < 36; j++) {
    let z = pts[j][2],
      x =
        wrap(
          pts[j][0] * w * 1.6 -
            travel * (0.23 + z * 0.35) -
            clock * (12 + z * 15),
          w * 1.6,
        ) -
        w * 0.3,
      y = wrap(pts[j][1] * h - travel * (0.15 + z * 0.25), h);
    let k = 3 + z * 8;
    g.save();
    g.translate(x, y);
    g.globalAlpha = 0.12 + z * 0.15;
    g.fillStyle = "#061d32";
    g.beginPath();
    g.ellipse(0, 0, k, k * 0.32, 0, 0, 7);
    g.moveTo(k * 0.7, 0);
    g.lineTo(k * 1.65, -k * 0.5);
    g.lineTo(k * 1.65, k * 0.5);
    g.closePath();
    g.fill();
    g.restore();
  }
  // Le fond marin apparaît quand on arrive en profondeur.
  for (let layer = 0; layer < 3; layer++) {
    g.globalAlpha = Math.max(0, (d - 0.65) * 2.8) * (0.35 + layer * 0.2);
    g.fillStyle = ["#12344b", "#09263b", "#031a2b"][layer];
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w + 20; x += 20) {
      let wx = x + travel * (0.13 + layer * 0.15);
      g.lineTo(
        x,
        h * (1.22 - d * 0.38 + layer * 0.06) +
          Math.sin(wx * 0.004 + layer) * h * 0.055 +
          Math.sin(wx * 0.012) * h * 0.018,
      );
    }
    g.lineTo(w, h);
    g.fill();
  }
  g.globalAlpha = 1;
  // Affiche les déchets au moment du chapitre sur la pollution.
  let debris = Math.max(0, 1 - Math.abs(s - 0.2) * 12);
  g.globalAlpha = debris * 0.55;
  g.strokeStyle = "#c2d4d2";
  for (let j = 0; j < 9; j++) {
    let x = wrap(pts[j][0] * w - travel * 0.32, w),
      y = wrap(pts[j][1] * h - travel * 0.48, h);
    g.save();
    g.translate(x, y);
    g.rotate(t * 0.0002 + j);
    g.strokeRect(-8, -15, 16, 30);
    g.strokeRect(-4, -20, 8, 5);
    g.restore();
  }
  g.globalAlpha = 1;
  // Change le contenu seulement quand on passe à un autre chapitre.
  let ch = chapters[i];
  if (i !== last) {
    last = i;
    renderChapter(i);
  }
  // Fait apparaître et disparaître le texte pendant le scroll.
  let alpha = Math.max(0, 1 - Math.pow(Math.abs(f) * 2, 5));
  $("#copy").style.opacity = alpha;
  $("#copy").style.transform = `translateY(${-f * 110}px)`; // On calcule les positions intermédiaires pour éviter que la baleine se téléporte.
  const k = Math.min(chapters.length - 2, Math.floor(q)),
    u = Math.max(0, Math.min(1, q - k)),
    ease = u * u * (3 - 2 * u);
  // Calcule une valeur entre deux positions.
  const mix = (a, b) => a + (b - a) * ease;
  // Définit la position et la taille de la baleine pour chaque chapitre.
  const pose = (j) => {
    const v = j / (chapters.length - 1),
      dep = Math.sin(v * Math.PI);
    return [
      j === 1 || j === 5 ? -48 : Math.sin(v * 9) * 19 - 12,
      Math.sin(v * 12) * 15 + (j === 6 ? 35 : 0),
      j === 6 ? 0.58 : 0.8 + dep * 0.25,
    ];
  };
  const aPose = pose(k),
    bPose = pose(k + 1);
  // Applique la position, la rotation et la taille de la baleine.
  $("#whale").style.transform =
    `translate(${mix(aPose[0], bPose[0])}%,${mix(aPose[1], bPose[1]) + Math.sin(t * 0.001) * 3}%) rotate(${Math.cos(s * Math.PI) * 23}deg) scale(${mix(aPose[2], bPose[2])})`;
  // Met à jour la profondeur affichée et la barre de progression.
  $("#depth").textContent =
    Math.round(d * 120) +
    " M · " +
    (s < 0.08 || s > 0.95 ? "SURFACE" : s < 0.5 ? "IMMERSION" : "REMONTÉE");
  $("#fill").style.width = s * 100 + "%";
  requestAnimationFrame(frame);
}

// Garde en mémoire le dernier chapitre affiché.

let last = -1;

const base = "https://projectrescueocean.org/";

const link = (label, path) =>
  `<a href="${path === "boutique/" ? "boutique/boutique.html" : base + path}">${label} <span>↗</span></a>`;

// Disposition du texte pour chaque chapitre.

const layouts = [
  "left",
  "right",
  "number",
  "compact",
  "center",
  "right",
  "compact",
  "center",
  "compact",
  "right",
  "center",
];

// Type de bouton utilisé dans chaque chapitre.

const styles = [
  "cta",
  "link",
  "link",
  "outline",
  "circle",
  "link",
  "link",
  "outline",
  "link",
  "outline",
  "cta",
];

const extra = $("#extras");

// Permet de rejoindre directement un chapitre avec un scroll fluide.

function jump(i) {
  window.scrollTo({
    top: (i / (chapters.length - 1)) * ($("main").offsetHeight - innerHeight),
    behavior: "smooth",
  });
}

// Crée les points de navigation entre les chapitres.
chapters.forEach((ch, i) => {
  let b = document.createElement("button");
  b.title = ch[0];
  b.setAttribute("aria-label", ch[0]);
  b.onclick = () => jump(i);
  $("#chapterNav").append(b);
});

// Met à jour le texte, les boutons et les chiffres selon le chapitre.

function renderChapter(i) {
  let ch = chapters[i],
    a = $("#action");
  $("#copy").dataset.layout = layouts[i];
  // Adapte la position du texte et les indications au dernier chapitre.
  $("#copy").classList.toggle("fin-parcours", i === chapters.length - 1);
  $("#scene").classList.toggle("fin-parcours", i === chapters.length - 1);
  $("#copy").classList.toggle("impact", i === 6);
  $("small").textContent = ch[0];
  $("h1").innerHTML = ch[1].replace("\n", "<br>");
  $("p").textContent = ch[2];
  a.className = "cta " + styles[i];
  a.hidden = !ch[3];
  a.textContent = ch[3] + " ↗";
  a.href = ch[4] === "boutique/" ? "boutique/boutique.html" : ch[4] === "faire-un-don/" ? "don/don.html" : base + ch[4];
  $("#stats").hidden = i !== 6;
  extra.innerHTML = "";
  extra.hidden = false;
  [...$("#chapterNav").children].forEach((b, j) =>
    b.classList.toggle("active", i === j),
  );
  // Ajoute les interactions propres à chaque section.
  if (i === 0) {
    a.hidden = true;
    extra.innerHTML =
      '<button class="donate" onclick="jump(1)">Commencer la plongée ↓</button>';
  } else if (i === 2) {
    $("h1").innerHTML = "10 MILLIONS<br>DE TONNES";
    $("p").textContent =
      "de plastique rejoignent les océans chaque année, environ.";
    extra.innerHTML =
      '<span class="note">Le constat · poursuivre la plongée ↓</span>';
  } else if (i === 3) {
    a.hidden = true;
    extra.innerHTML =
      '<div class="choices">' +
      link("Participer à une collecte", "nettoyage-de-plage/") +
      link("Rejoindre le mouvement", "agir-avec-project-rescue-ocean/") +
      "</div>";
  } else if (i === 4) {
    extra.innerHTML =
      '<span class="note">Comprendre aujourd’hui. Protéger demain.</span>';
  } else if (i === 5) {
    extra.innerHTML =
      '<div class="chips"><button data-answer="Organiser une collecte autonome avec du matériel adapté.">Collecter</button><button data-answer="Mobiliser une école, une entreprise ou une collectivité.">Parrainer</button></div><p class="answer" aria-live="polite">Choisissez une action.</p>';
  } else if (i === 7) {
    a.hidden = true;
    extra.innerHTML =
      '<div class="choices"><button onclick="jump(3)">01 · Dépolluer <span>↗</span></button><button onclick="jump(4)">02 · Sensibiliser <span>↗</span></button><button onclick="jump(8)">03 · Mobiliser <span>↗</span></button></div>';
  } else if (i === 8) {
    a.hidden = true;
    extra.innerHTML =
      '<div class="choices">' +
      link("Devenir bénévole", "agir-avec-project-rescue-ocean/") +
      link("Devenir membre", "agir-avec-project-rescue-ocean/") +
      link("Devenir partenaire", "agir-avec-project-rescue-ocean/") +
      "</div>";
  } else if (i === 10) {
    a.hidden = true;
    extra.innerHTML =
      '<div class="chips donation-chips"><button data-don="10">10 €</button><button data-don="25">25 €</button><button data-don="50">50 €</button></div><p class="answer">Choisissez le montant de votre don.</p><a class="donate" href="don/don.html?montant=25">Accéder au don ↗</a>';
  } else {
    extra.hidden = true;
  }
  // Gère la sélection des actions et des montants de don. Le montant est transmis à la page de don.
  extra.querySelectorAll("button[data-answer],button[data-don]").forEach(
    (b) =>
      (b.onclick = () => {
        extra
          .querySelectorAll("button")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        extra.querySelector(".answer").textContent =
          b.dataset.answer ||
          "Montant souhaité : " +
            b.dataset.don +
            " €";
        if (b.dataset.don) extra.querySelector("a.donate").href = "don/don.html?montant=" + b.dataset.don;
      }),
  );
}
requestAnimationFrame(frame);

// Affiche le header en haut de page ou quand on remonte le scroll.

const header = document.querySelector("#scene header");

let dernierScroll = Math.max(0, window.scrollY);

function actualiserHeader() {
  const position = Math.max(0, window.scrollY);
  if (position <= 40 || Math.abs(position - dernierScroll) >= 8) {
    const cacher = position > 40 && position > dernierScroll;
    header.classList.toggle("header-cache", cacher);
    header.inert = cacher;
    dernierScroll = position;
  }
}
window.addEventListener("scroll", actualiserHeader, { passive: true });

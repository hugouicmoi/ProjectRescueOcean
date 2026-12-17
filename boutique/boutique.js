// Catalogue boutique

// Liste des produits avec leur prix et leur catégorie

const products = [
  ["Casquette officielle", 20, "couleurs", "cap"],
  ["Gourde isotherme", 20, "action", "bottle"],
  ["Sac de collecte en jute", 5, "action", "bag"],
  ["Cendrier de poche", 2, "action", "box"],
  ["Livre « Ivy la Sirène »", 15, "sensibiliser", "book"],
  ["Pack Stickers", 5, "sensibiliser", "box"],
  ["Sac filet de plage", 8, "action", "bag"],
  ["Tee-shirt blanc Homme", 20, "couleurs", "shirt"],
  ["Tee-shirt blanc Femme", 20, "couleurs", "shirt"],
  ["Tee-shirt blanc Enfant", 15, "couleurs", "shirt"],
  ...nouveauxProduits,
];

// Pictogrammes des produits

// Formes SVG utilisées pour les illustrations

const shapes = {
  cap: "M15 60 Q15 15 55 15 Q85 15 85 60 L15 60 M55 60 Q105 55 110 75 L55 75Z",
  bottle: "M45 10 H75 V25 L85 40 V105 H35 V40 L45 25Z",
  bag: "M20 35 H100 L95 105 H25Z M40 35 Q40 0 60 10 Q80 0 80 35",
  box: "M25 25 H95 V95 H25Z M35 40 H85",
  book: "M15 20 Q40 10 60 25 Q80 10 105 20 V100 Q80 90 60 105 Q40 90 15 100Z M60 25 V105",
  shirt:
    "M40 15 L15 30 L5 55 L30 65 L35 50 V105 H85 V50 L90 65 L115 55 L105 30 L80 15 Q60 40 40 15Z",
};

// Affiche les prix en euros

const money = (n) => n.toFixed(2).replace(".", ",") + " €";

// Construit les cartes du catalogue

function render(target, list) {
  target.innerHTML = list
    .map((i) => {
      let [name, price, cat, shape] = products[i];
      const nouveau = estNouveauProduit(i);
      if (nouveau) return `<article class="product product-new"><a class="visual" href="../produit/produit.html?id=${i}"><span class="new-badge">Nouveauté</span><img src="${photoProduit(i,0,true)}" alt="${name}" loading="lazy" decoding="async"></a><div class="info"><h3><a href="../produit/produit.html?id=${i}">${name} →</a></h3><strong>${prixProduit(price)}</strong><p class="product-summary">${descriptionsProduits[i].court}</p><small>Disponibilité à confirmer</small><a class="new-product-link" href="../produit/produit.html?id=${i}">Découvrir le produit →</a></div></article>`;
      return `<article class="product"><a class="visual" href="../produit/produit.html?id=${i}"><img src="${photoProduit(i, 0, true)}" alt="${name}" loading="lazy" decoding="async"></a><div class="info"><h3><a href="../produit/produit.html?id=${i}">${name} →</a></h3><strong>${money(price)}</strong><p class="product-summary">${descriptionsProduits[i].court}</p>${shape === "shirt" ? '<select aria-label="Taille"><option value="">Choisir une taille</option><option>S</option><option>M</option><option>L</option><option>XL</option></select>' : ""}<button data-add="${i}">Ajouter au panier →</button></div></article>`;
    })
    .join("");
}
const catalogueIds = products.map((_,i)=>i).sort((a,b)=>Number(estNouveauProduit(b))-Number(estNouveauProduit(a)));
function filterCatalogue(f) {
  document.querySelector("#products").dataset.category = f;
  render(document.querySelector("#products"), catalogueIds.filter(i => f === "all" || (f === "nouveautes" ? estNouveauProduit(i) : products[i][2] === f)));
  document.querySelectorAll(".filters button").forEach(x => {
    x.classList.toggle("active", x.dataset.filter === f);
    x.setAttribute("aria-pressed", String(x.dataset.filter === f));
  });
}
filterCatalogue(new URLSearchParams(location.search).get("categorie") === "nouveautes" ? "nouveautes" : "all");

// Filtre les produits selon la catégorie choisie

// Récupère le panier enregistré dans le navigateur

let basket = [];
try {
  basket = JSON.parse(localStorage.getItem("proBasket") || "[]").filter(x => products[x.id] && products[x.id][1] !== null);
} catch {}
const dialog = document.querySelector("#cart");

// Actualise le panier et son total

function update() {
  try {
    localStorage.setItem("proBasket", JSON.stringify(basket));
  } catch {}
  document.querySelector("#cartOpen").textContent = `Panier (${basket.length})`;
  document.querySelector("#items").innerHTML =
    basket
      .map(
        (x, i) =>
          `<div class="cartrow"><span>${products[x.id][0]} ${x.size || ""}</span><span>${money(products[x.id][1])} <button data-remove="${i}">×</button></span></div>`,
      )
      .join("") || "Votre panier est vide.";
  document.querySelector("#total").textContent =
    "Total : " + money(basket.reduce((s, x) => s + products[x.id][1], 0));
}

// Gère les clics sur les filtres et les boutons du panier
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.filter) {
    const f = b.dataset.filter;
    filterCatalogue(f);
    if (b.closest(".categories"))
      document.querySelector("#collection").scrollIntoView();
  }
  if (b.dataset.add !== undefined) {
    if (!products[Number(b.dataset.add)] || products[Number(b.dataset.add)][1] === null) return;
    const sel = b.parentElement.querySelector("select");
    if (sel && !sel.value) {
      sel.focus();
      return;
    }
    basket.push({ id: Number(b.dataset.add), size: sel?.value });
    update();
    b.textContent = "Ajouté ✓";
    setTimeout(() => (b.textContent = "Ajouter au panier →"), 900);
  }
  if (b.dataset.remove !== undefined) {
    basket.splice(Number(b.dataset.remove), 1);
    update();
  }
  if (b.id === "cartOpen") {
    update();
    dialog.showModal();
  }
  if (b.id === "closeCart") dialog.close();
});
update();

// Récupère les éléments nécessaires aux animations

const journey = document.querySelector("#journey"),
  stand = document.querySelector("#stand"),
  chapters = [...document.querySelectorAll(".chapter")],
  sea = document.querySelector("#sea"),
  ctx = sea.getContext("2d");

let smooth = 0;

let reeled = -1,
  manualLift = 0,
  lastChapter = -1;

// Textes du journal de bord

const logs = [
  "Départ du stand solidaire",
  "Un filet chargé de déchets",
  "Une collection remonte à bord",
  "Un livre pour les générations futures",
  "Le coffre des achats solidaires",
  "Du matériel pour les bénévoles",
  "Cap sur un océan plus propre",
];

const reel = document.querySelector("#reel");
reel.addEventListener("click", () => {
  reeled = Math.round(smooth);
  reel.disabled = true;
});

// Déplace le scroll vers une étape

function go(i) {
  window.scrollTo({
    top: (i * (journey.offsetHeight - innerHeight)) / 6,
    behavior: "smooth",
  });
}

// Accède directement au catalogue

function catalog() {
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
}

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// Positions du stand à chaque étape

const positions = [0.72, 0.3, 0.7, 0.3, 0.73, 0.29, 0.62];

// Anime la scène à chaque image

function frame(t) {
  let p = clamp(scrollY / (journey.offsetHeight - innerHeight), 0, 1) * 6;
  smooth += (p - smooth) * 0.065;
  let i = Math.min(5, Math.floor(smooth)),
    f = smooth - i,
    e = f * f * (3 - 2 * f),
    x = positions[i] + (positions[i + 1] - positions[i]) * e;
  let mobile = innerWidth < 700;
  stand.style.left = (mobile ? 50 : x * 100) + "%";
  stand.style.transform = `translate(-50%,-50%) translateY(${Math.sin(t / 850) * 7}px) rotate(${Math.sin(t / 1400) * 1.3}deg) scale(${1 + 0.12 * Math.sin((smooth * Math.PI) / 2) + 0.09 * Math.sin((smooth * Math.PI) / 3)})`;
  // Affiche le texte selon la progression du scroll
  chapters.forEach((c, j) => {
    let a = clamp(1 - Math.abs(smooth - j) * 2, 0, 1);
    c.style.opacity = a;
    c.style.transform = `translateY(${(j - smooth) * 35}px)`;
    c.classList.toggle("active", a > 0.5);
  });
  // Anime les articles présentés pendant le parcours
  document.querySelectorAll(".scene-product").forEach((el) => {
    const j = Number(el.dataset.chapter),
      delta = smooth - j,
      a = clamp(1 - Math.abs(delta) * 2.5, 0, 1);
    el.style.opacity = a;
    el.style.left = (mobile ? 50 : j % 2 ? 25 : 75) + "%";
    el.style.transform = `translate(-50%,-50%) translateY(${delta * 90 + Math.sin(t / 850) * 5}px) rotate(${Math.sin(t / 1400) * 2}deg) scale(${0.82 + 0.18 * a})`;
    el.classList.toggle("active", a > 0.6);
    el.tabIndex = a > 0.6 ? 0 : -1;
  });
  // Détermine l’étape actuelle
  let chapter = Math.round(smooth),
    local = smooth - chapter;
  if (chapter !== lastChapter) {
    lastChapter = chapter;
    document.querySelector("#logbook strong").textContent = logs[chapter];
    reel.disabled = reeled === chapter;
    reel.textContent =
      reeled === chapter ? "Prise remontée" : "Remonter la ligne ↑";
  }
  // Lisse le mouvement manuel de la ligne
  manualLift += ((reeled === chapter ? 1 : 0) - manualLift) * 0.055;
  if (reeled === chapter) reel.textContent = "Prise remontée";
  // Calcule la hauteur de la prise
  let reveal = clamp(1 - Math.abs(local) * 2, 0, 1);
  window.sonScene?.(smooth / 6, 0, chapter, reveal);
  let lift =
    440 -
    [35, 150, 185, 170, 135, 150, 100][chapter] * reveal -
    65 * manualLift +
    Math.sin(t / 500) * 4;
  document
    .querySelector("#line")
    .setAttribute(
      "d",
      `M690 195Q${690 + Math.sin(t / 700) * 10} ${(195 + lift) / 2} 690 ${lift}`,
    );
  document
    .querySelector("#catch")
    .setAttribute(
      "transform",
      `translate(690 ${lift}) rotate(${Math.sin(t / 550) * 5})`,
    );
  document.querySelectorAll("[data-catch]").forEach((g) => {
    g.style.opacity = Number(g.dataset.catch) === chapter ? reveal : 0;
  });
  // Déplace les éléments du décor
  const event = (id, alpha, x, y) => {
    let g = document.getElementById(id);
    g.style.opacity = clamp(alpha, 0, 1);
    g.setAttribute("transform", `translate(${x} ${y})`);
  };
  event(
    "birds",
    0.8,
    ((t / 45 + smooth * 80) % 1250) - 180,
    105 + Math.sin(t / 1100) * 12,
  );
  event(
    "debris",
    1 - Math.abs(smooth - 1) * 1.5,
    ((t / 95) % 1200) - 150,
    355 + Math.sin(t / 700) * 6,
  );
  event(
    "school",
    1 - Math.abs(smooth - 5) * 0.8,
    1000 - ((t / 30) % 1200),
    470 + Math.sin(t / 900) * 12,
  );
  event("lighthouse", 1 - Math.abs(smooth - 6), 820, 294);
  document.querySelector("#progress").textContent =
    `LE STAND / 0${Math.round(smooth) + 1} — 07`;
  // Adapte le canvas à la taille de l’écran
  let w = sea.clientWidth,
    h = sea.clientHeight;
  if (sea.width !== w || sea.height !== h) {
    sea.width = w;
    sea.height = h;
  }
  ctx.clearRect(0, 0, w, h);
  // Dessine les différentes couches de vagues
  for (let k = 0; k < 8; k++) {
    let y = h * (0.49 + k * 0.075);
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let xx = 0; xx <= w + 10; xx += 10) {
      ctx.lineTo(
        xx,
        y +
          Math.sin(xx / (80 + k * 18) + t / (850 + k * 200) + smooth * 2) *
            (5 + k * 2) +
          Math.cos(xx / 27 + k) * 2,
      );
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = `rgba(${k % 2 ? 0 : 194},${k % 2 ? 66 : 235},${k % 2 ? 105 : 252},${0.07 + k * 0.012})`;
    ctx.fill();
    ctx.strokeStyle = "#dce6d64d";
    ctx.stroke();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

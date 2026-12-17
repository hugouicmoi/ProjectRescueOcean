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

// Récupère le produit choisi dans l'adresse de la page.

const raw = Number(new URLSearchParams(location.search).get("id") || 0),
  id = Number.isInteger(raw) && products[raw] ? raw : 0;

const [name, price, cat, shape] = products[id];
const nouveau = estNouveauProduit(id);

const $ = (s) => document.querySelector(s),
  money = (n) => n.toFixed(2).replace(".", ",") + " €";

const categories = {
  action: "Passer à l’action",
  couleurs: "Porter nos couleurs",
  sensibiliser: "Sensibiliser",
};

const svg = (s) =>
  `<svg viewBox="0 0 120 120" fill="#ffffff66" stroke="#004269" stroke-width="2"><path d="${shapes[s]}"/></svg>`;
$("#name").textContent = name;
$("#price").textContent = prixProduit(price);
$("#category").textContent = nouveau ? "Nouveautés" : categories[cat];
// Galerie de photographies
const gallery = photosProduits[id];
$("#photo").classList.add("product-gallery");
$("#photo").innerHTML = `
  <div class="gallery-main"><img id="productMainPhoto" src="${photoProduit(id)}" alt="${name}" decoding="async" fetchpriority="high"></div>
  <div class="gallery-thumbs" role="group" aria-label="Photos du produit">
    ${gallery.map((_, i) => `<button type="button" class="gallery-thumb" data-photo="${i}" aria-label="Afficher la photo ${i+1}" aria-pressed="${i===0}"><img src="${photoProduit(id,i,true)}" alt="" decoding="async" loading="lazy"></button>`).join("")}
  </div>`;
$("#photo").addEventListener("click", e => {
  const button = e.target.closest("[data-photo]");
  if (!button) return;
  const index = Number(button.dataset.photo);
  if (!gallery[index]) return;
  $("#productMainPhoto").src = photoProduit(id,index);
  $("#productMainPhoto").alt = `${$("#name").textContent} — Photo ${index+1}`;
  $("#photo").querySelectorAll("[data-photo]").forEach(b => b.setAttribute("aria-pressed", String(b===button)));
});
$("#desc").textContent = descriptionsProduits[id].description;
const informationsProduit = document.querySelectorAll(".detail details p");
informationsProduit[0].textContent = descriptionsProduits[id].details;
if (nouveau) {
  $(".crumb a").href = "../boutique/boutique.html?categorie=nouveautes#collection";
  $("#name").insertAdjacentHTML("beforebegin", '<span class="new-badge detail-badge">Nouveauté</span>');
  $("#minus").closest(".options").hidden = true;
  $("#sizes").hidden = true;
  $("#add").disabled = true;
  $("#add").textContent = "Disponibilité à confirmer";
  $("#notice").textContent = "Prix, caractéristiques et disponibilité à confirmer avant la mise en vente.";
  const details = document.querySelectorAll(".detail details p");
  details[1].textContent = "Les conditions de livraison et de retour seront précisées avant la mise en vente.";
}
document.title = name + " — Project Rescue Ocean";

// Quantité et taille sélectionnées

let qty = 1,
  size = "";
if (shape === "shirt" && !nouveau) {
  $("#sizes").innerHTML =
    '<strong>Taille</strong><div class="options">' +
    ["S", "M", "L", "XL"]
      .map((s) => `<button data-size="${s}">${s}</button>`)
      .join("") +
    "</div>";
  $("#sizes").onclick = (e) => {
    if (e.target.dataset.size) {
      size = e.target.dataset.size;
      document
        .querySelectorAll("[data-size]")
        .forEach((b) => b.classList.toggle("active", b.dataset.size === size));
    }
  };
}

// Boutons pour modifier la quantité
$("#minus").onclick = () =>
  ($("#qty").textContent = qty = Math.max(1, qty - 1));
$("#plus").onclick = () =>
  ($("#qty").textContent = qty = Math.min(99, qty + 1));

// Panier local.

// Récupère le panier enregistré dans le navigateur

let basket = [];
try {
  basket = JSON.parse(localStorage.getItem("proBasket") || "[]").filter(x => products[x.id] && products[x.id][1] !== null);
} catch {}

// Actualise le panier et son total

function update() {
  try {
    localStorage.setItem("proBasket", JSON.stringify(basket));
  } catch {}
  $("#cartOpen").textContent = "Panier (" + basket.length + ")";
  $("#items").innerHTML =
    basket
      .map(
        (x, i) =>
          `<div class="cartrow"><span>${products[x.id][0]} ${x.size || ""}</span><button data-remove="${i}">×</button></div>`,
      )
      .join("") || "Votre panier est vide.";
  $("#total").textContent = money(
    basket.reduce((a, x) => a + products[x.id][1], 0),
  );
}

// Ajoute la quantité choisie au panier
$("#add").onclick = () => {
  if (price === null) return;
  if (shape === "shirt" && !size) {
    $("#notice").textContent = "Choisissez une taille.";
    return;
  }
  for (let i = 0; i < qty; i++) basket.push({ id, size });
  update();
  $("#notice").textContent = "Produit ajouté au panier.";
};
$("#cartOpen").onclick = () => $("#cart").showModal();
$("#closeCart").onclick = () => $("#cart").close();
$("#items").onclick = (e) => {
  if (e.target.dataset.remove !== undefined) {
    basket.splice(Number(e.target.dataset.remove), 1);
    update();
  }
};
update();

// Affiche les produits similaires
$("#related").innerHTML = products
  .map((p, i) => ({ p, i }))
  .filter((x) => x.i !== id)
  .sort((a, b) => (b.p[2] === cat) - (a.p[2] === cat))
  .slice(0, 3)
  .map(
    ({ p, i }) =>
      `<a href="produit.html?id=${i}"><div class="visual"><img src="${photoProduit(i,0,true)}" alt="${p[0]}" loading="lazy" decoding="async"></div><div class="info"><h3>${p[0]}</h3><strong>${prixProduit(p[1])}</strong>Découvrir →</div></a>`,
  )
  .join("");

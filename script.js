// =====================================================
//  script.js
//  Concepts utilisés : variables, tableaux, boucles,
//  fonctions, conditions, manipulation du DOM, événements
// =====================================================


// ---------- 1. DONNÉES : un tableau d'objets ----------
// Les prix sont des entiers en millimes (1800 = 1.800 DT)
const carte = [
  {
    titre: "☕ CAFÉS",
    plats: [
      { nom: "Express", prix: 1800 },
      { nom: "Café direct", prix: 2000 },
      { nom: "Capucin", prix: 2000 },
      { nom: "Américain", prix: 2000 },
      { nom: "Café turc", prix: 2000 },
      { nom: "Double express", prix: 2500 }
    ]
  },
  {
    titre: "🍊 JUS",
    plats: [
      { nom: "Citronnade", prix: 2500 },
      { nom: "Jus d'orange pressé", prix: 3500 },
      { nom: "Jus de fraise", prix: 3500 },
      { nom: "Jus de banane", prix: 3500 }
    ]
  },
  {
    titre: "🥤 SODAS & EAU",
    plats: [
      { nom: "Coca-Cola / Fanta", prix: 2000 },
      { nom: "Boga", prix: 2000 },
      { nom: "Schweppes", prix: 2500 },
      { nom: "Eau minérale 0.5L", prix: 1000 }
    ]
  }
];


// ---------- 2. FONCTION avec paramètre et valeur de retour ----------
// Transforme 1800 en "1.800" (dinars.millimes)
function formatPrix(millimes) {
  const dinars = Math.floor(millimes / 1000);  // division entière
  const reste = millimes % 1000;               // modulo : le reste
  return dinars + "." + String(reste).padStart(3, "0");
}


// ---------- 3. FONCTION qui crée une catégorie ----------
function creerCategorie(categorie) {
  const boite = document.createElement("div");
  boite.className = "menu-box";

  const titre = document.createElement("h3");
  titre.textContent = categorie.titre;
  boite.appendChild(titre);

  // BOUCLE for : on parcourt tous les plats de la catégorie
  for (let i = 0; i < categorie.plats.length; i++) {
    const plat = categorie.plats[i];

    const ligne = document.createElement("div");
    ligne.className = "item";
    ligne.innerHTML =
      '<span class="item-name">' + plat.nom + '</span>' +
      '<span class="item-price">' + formatPrix(plat.prix) + '</span>';

    boite.appendChild(ligne);
  }

  return boite;
}


// ---------- 4. BOUCLE : on affiche toutes les catégories ----------
const conteneurMenu = document.getElementById("menu");

for (let i = 0; i < carte.length; i++) {
  conteneurMenu.appendChild(creerCategorie(carte[i]));
}


// ---------- 5. CONDITION : le message change selon l'heure ----------
const accroche = document.querySelector(".kicker");
const heure = new Date().getHours();

if (heure >= 6 && heure < 12) {
  accroche.textContent = "BONJOUR · OUVERT 24H / 24";
} else if (heure >= 12 && heure < 18) {
  accroche.textContent = "BON APRÈS-MIDI · OUVERT 24H / 24";
} else {
  accroche.textContent = "BONSOIR · OUVERT 24H / 24";
}


// ---------- 6. BOUCLE : création des braises ----------
const conteneurBraises = document.getElementById("embers");

for (let i = 0; i < 25; i++) {
  const braise = document.createElement("span");
  braise.className = "ember";

  const taille = Math.random() * 4 + 2;   // entre 2 et 6 px
  braise.style.width = taille + "px";
  braise.style.height = taille + "px";
  braise.style.left = Math.random() * 100 + "%";
  braise.style.animationDuration = (Math.random() * 8 + 6) + "s";
  braise.style.animationDelay = -(Math.random() * 14) + "s";

  conteneurBraises.appendChild(braise);
}


// ---------- 7. ÉVÉNEMENT : la lumière suit la souris ----------
const lumiere = document.getElementById("light");

document.addEventListener("mousemove", function (event) {
  lumiere.style.left = event.clientX + "px";
  lumiere.style.top = event.clientY + "px";
});

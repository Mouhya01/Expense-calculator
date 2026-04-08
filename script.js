// ======== RÉFÉRENCES DOM ========
const boutonInitial = document.getElementById("btn-initial");
const revenuInitial = document.getElementById("initial-revenu");

const nomDepense = document.getElementById("nom-depense");
const montantDepense = document.getElementById("montant");
const selectCategorie = document.getElementById("catégorie");

const boutonAjout = document.getElementById("ajout-btn");

const totalDepense = document.getElementById("total-depense");
const soldeRestant = document.getElementById("solde-restant");

const tableDepense = document.getElementById("valeur-depense");

const montant = parseFloat(montantDepense.value);
let revenu = 0;
let graphique; // pour Chart.js

// ======== AJOUTER UNE DÉPENSE ========
function ajouterDepense() {
  const nom = nomDepense.value.trim();
  const categorie = selectCategorie.value;

  if (!nom || isNaN(montant) || montant <= 0 || !categorie) {
    alert("Merci de remplir correctement tous les champs !");
    return;
  }

  const nouvelleLigne = document.createElement("tr");
  nouvelleLigne.innerHTML = `
    <td>${nom}</td>
    <td>${montant.toFixed(2)} €</td>
    <td>${categorie}</td>
    <td><button class="btn-supprimer">❌</button></td>
  `;
  tableDepense.appendChild(nouvelleLigne);

  // Ajouter dans localStorage
  const depenses = JSON.parse(localStorage.getItem("depenses")) || [];
  depenses.push({ nom, montant, categorie });
  localStorage.setItem("depenses", JSON.stringify(depenses));

  // Gestion suppression
  nouvelleLigne.querySelector(".btn-supprimer").addEventListener("click", () => {
    nouvelleLigne.remove();
    supprimerDansLocalStorage(nom, montant, categorie);
    mettreAJourResume();
    afficherGraphique();
  });

  // Réinitialisation champs
  nomDepense.value = "";
  montantDepense.value = "";
  selectCategorie.selectedIndex = 0;

  mettreAJourResume();
  afficherGraphique();
}

boutonAjout.addEventListener("click", ajouterDepense);

// ======== ENTRÉE DU REVENU INITIAL ========
boutonInitial.addEventListener("click", () => {
  const valeur = parseFloat(revenuInitial.value);
  if (isNaN(valeur) || valeur <= 0) {
    alert("Veuillez entrer un revenu initial valide.");
    return;
  }
  revenu = valeur;
  mettreAJourResume();
});

// ======== MISE À JOUR TOTAL & SOLDE ========
function mettreAJourResume() {
  let total = 0;
  const lignes = tableDepense.querySelectorAll("tr");

  lignes.forEach(ligne => {
    const montantText = ligne.querySelector("td:nth-child(2)").textContent.replace("€", "").trim();
    const montant = parseFloat(montantText);
    if (!isNaN(montant)) {
      total += montant;
    }
  });

  totalDepense.textContent = `${total.toFixed(2)} €`;

  const solde = revenu - total;
  soldeRestant.textContent = isNaN(solde) ? "—" : `${solde.toFixed(2)} €`;
}

// ======== SUPPRESSION DANS LOCALSTORAGE ========
function supprimerDansLocalStorage(nom, montant, categorie) {
  let depenses = JSON.parse(localStorage.getItem("depenses")) || [];
  depenses = depenses.filter(
    d => !(d.nom === nom && d.montant === montant && d.categorie === categorie)
  );
  localStorage.setItem("depenses", JSON.stringify(depenses));
}

// ======== GRAPHIQUE DES DÉPENSES ========
function afficherGraphique() {
  const depenses = JSON.parse(localStorage.getItem("depenses")) || [];

  const depensesParCategorie = {};
  depenses.forEach(dep => {
    if (!depensesParCategorie[dep.categorie]) {
      depensesParCategorie[dep.categorie] = 0;
    }
    depensesParCategorie[dep.categorie] += parseFloat(dep.montant);
  });

  const categories = Object.keys(depensesParCategorie);
  const montants = Object.values(depensesParCategorie);

  if (graphique) graphique.destroy();

  const ctx = document.getElementById("graphiqueDepenses").getContext("2d");
  graphique = new Chart(ctx, {
    type: "pie",
    data: {
      labels: categories,
      datasets: [{
        data: montants,
        backgroundColor: [
          "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#FF9F40"
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
        title: {
          display: true,
          text: 'Répartition des dépenses par catégorie'
        }
      }
    }
  });
}

// ======== CHARGEMENT INITIAL ========
window.addEventListener("DOMContentLoaded", () => {
  revenu = parseFloat(localStorage.getItem("revenu")) || 0;
  revenuInitial.value = revenu;

  const depenses = JSON.parse(localStorage.getItem("depenses")) || [];
  depenses.forEach(dep => {
    const ligne = document.createElement("tr");
    ligne.innerHTML = `
      <td>${dep.nom}</td>
      <td>${parseFloat(dep.montant).toFixed(2)} €</td>
      <td>${dep.categorie}</td>
      <td><button class="btn-supprimer">❌</button></td>
    `;
    ligne.querySelector(".btn-supprimer").addEventListener("click", () => {
      ligne.remove();
      supprimerDansLocalStorage(dep.nom, dep.montant, dep.categorie);
      mettreAJourResume();
      afficherGraphique();
    });
    tableDepense.appendChild(ligne);
  });

  mettreAJourResume();
  afficherGraphique();
});

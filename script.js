// ======== DOM REFERENCES ========
const boutonInitial = document.getElementById("btn-initial");
const revenuInitial = document.getElementById("initial-revenu");

const nomDepense = document.getElementById("nom-depense");
const montantDepense = document.getElementById("montant");
const selectCategorie = document.getElementById("catégorie");

const boutonAjout = document.getElementById("ajout-btn");

const totalDepense = document.getElementById("total-depense");
const soldeRestant = document.getElementById("solde-restant");

const tableDepense = document.getElementById("valeur-depense");

let revenu = 0;
let graphique; // for Chart.js

// ======== ADD AN EXPENSE ========
function ajouterDepense() {
  const nom = nomDepense.value.trim();
  const montant = parseFloat(montantDepense.value); // Moved inside to capture value on click
  const categorie = selectCategorie.value;

  if (!nom || isNaN(montant) || montant <= 0 || !categorie) {
    alert("Please fill in all fields correctly!");
    return;
  }

  const nouvelleLigne = document.createElement("tr");
  nouvelleLigne.innerHTML = `
    <td>${nom}</td>
    <td>$${montant.toFixed(2)}</td>
    <td>${categorie.charAt(0).toUpperCase() + categorie.slice(1)}</td>
    <td><button class="btn-supprimer">❌</button></td>
  `;
  tableDepense.querySelector("tbody").appendChild(nouvelleLigne);

  // Add to localStorage
  const depenses = JSON.parse(localStorage.getItem("depenses")) || [];
  depenses.push({ nom, montant, categorie });
  localStorage.setItem("depenses", JSON.stringify(depenses));

  // Handle deletion
  nouvelleLigne.querySelector(".btn-supprimer").addEventListener("click", () => {
    nouvelleLigne.remove();
    supprimerDansLocalStorage(nom, montant, categorie);
    mettreAJourResume();
    afficherGraphique();
  });

  // Reset fields
  nomDepense.value = "";
  montantDepense.value = "";
  selectCategorie.selectedIndex = 0;

  mettreAJourResume();
  afficherGraphique();
}

boutonAjout.addEventListener("click", (e) => {
    e.preventDefault(); // Prevents form submission refresh
    ajouterDepense();
});

// ======== INITIAL INCOME ENTRY ========
boutonInitial.addEventListener("click", (e) => {
  e.preventDefault();
  const valeur = parseFloat(revenuInitial.value);
  if (isNaN(valeur) || valeur <= 0) {
    alert("Please enter a valid initial income.");
    return;
  }
  revenu = valeur;
  localStorage.setItem("revenu", revenu); // Save income to local storage
  mettreAJourResume();
});

// ======== UPDATE TOTAL & BALANCE ========
function mettreAJourResume() {
  let total = 0;
  const lignes = tableDepense.querySelectorAll("tbody tr");

  lignes.forEach(ligne => {
    const montantText = ligne.querySelector("td:nth-child(2)").textContent.replace("$", "").trim();
    const montant = parseFloat(montantText);
    if (!isNaN(montant)) {
      total += montant;
    }
  });

  totalDepense.textContent = `$${total.toFixed(2)}`;

  const solde = revenu - total;
  soldeRestant.textContent = isNaN(solde) ? "—" : `$${solde.toFixed(2)}`;
  
  // Visual feedback for negative balance
  if (solde < 0) {
      soldeRestant.style.color = "#e74c3c";
  } else {
      soldeRestant.style.color = "";
  }
}

// ======== DELETE FROM LOCALSTORAGE ========
function supprimerDansLocalStorage(nom, montant, categorie) {
  let depenses = JSON.parse(localStorage.getItem("depenses")) || [];
  depenses = depenses.filter(
    d => !(d.nom === nom && d.montant === montant && d.categorie === categorie)
  );
  localStorage.setItem("depenses", JSON.stringify(depenses));
}

// ======== EXPENSE CHART ========
function afficherGraphique() {
  const depenses = JSON.parse(localStorage.getItem("depenses")) || [];

  const depensesParCategorie = {};
  depenses.forEach(dep => {
    if (!depensesParCategorie[dep.categorie]) {
      depensesParCategorie[dep.categorie] = 0;
    }
    depensesParCategorie[dep.categorie] += parseFloat(dep.montant);
  });

  const categories = Object.keys(depensesParCategorie).map(c => c.charAt(0).toUpperCase() + c.slice(1));
  const montants = Object.values(depensesParCategorie);

  if (graphique) graphique.destroy();

  const canvas = document.getElementById("graphiqueDepenses");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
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
          text: 'Expense Distribution by Category'
        }
      }
    }
  });
}

// ======== INITIAL LOAD ========
window.addEventListener("DOMContentLoaded", () => {
  revenu = parseFloat(localStorage.getItem("revenu")) || 0;
  revenuInitial.value = revenu > 0 ? revenu : "";

  const depenses = JSON.parse(localStorage.getItem("depenses")) || [];
  const tbody = tableDepense.querySelector("tbody");
  
  depenses.forEach(dep => {
    const ligne = document.createElement("tr");
    ligne.innerHTML = `
      <td>${dep.nom}</td>
      <td>$${parseFloat(dep.montant).toFixed(2)}</td>
      <td>${dep.categorie.charAt(0).toUpperCase() + dep.categorie.slice(1)}</td>
      <td><button class="btn-supprimer">❌</button></td>
    `;
    ligne.querySelector(".btn-supprimer").addEventListener("click", () => {
      ligne.remove();
      supprimerDansLocalStorage(dep.nom, dep.montant, dep.categorie);
      mettreAJourResume();
      afficherGraphique();
    });
    tbody.appendChild(ligne);
  });

  mettreAJourResume();
  afficherGraphique();
});
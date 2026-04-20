let indexEdit = -1;

function ajouterEleve() {
  let eleve = {
    nom: document.getElementById("nom").value,
    ecole: document.getElementById("ecole").value,
    pays: document.getElementById("pays").value,
    classe: document.getElementById("classe").value,
    age: document.getElementById("age").value,
    dateNaissance: document.getElementById("dateNaissance").value
  };
  
  let eleves = JSON.parse(localStorage.getItem("eleves")) || [];
  
  if (indexEdit === -1) {
    eleves.push(eleve);
  } else {
    eleves[indexEdit] = eleve;
    indexEdit = -1;
  }
  
  localStorage.setItem("eleves", JSON.stringify(eleves));
  
  // 👉 MESSAGE
  afficherMessage("✅ Enregistrement réussi");
  
  // 👉 RESET FORMULAIRE
  document.querySelectorAll("input").forEach(input => input.value = "");
}

function afficherEleves() {
  let eleves = JSON.parse(localStorage.getItem("eleves")) || [];
  let table = document.getElementById("tableEleves");
  let compteur = document.getElementById("total");
  
  table.innerHTML = "";
  
  eleves.forEach((eleve, index) => {
    let row = `
        <tr>
            <td>${eleve.nom}</td>
            <td>${eleve.ecole}</td>
            <td>${eleve.pays}</td>
            <td>${eleve.classe}</td>
            <td>${eleve.age}</td>
            <td>${eleve.dateNaissance}</td>
            <td class="actions">
                <button onclick="modifier(${index})">✏️</button>
                <button onclick="supprimer(${index})">❌</button>
            </td>
        </tr>
        `;
    table.innerHTML += row;
  });
  
  if (compteur) compteur.innerText = eleves.length;
}

function supprimer(index) {
  let eleves = JSON.parse(localStorage.getItem("eleves")) || [];
  eleves.splice(index, 1);
  localStorage.setItem("eleves", JSON.stringify(eleves));
  afficherEleves();
}

function modifier(index) {
  let eleves = JSON.parse(localStorage.getItem("eleves")) || [];
  let e = eleves[index];
  
  document.getElementById("nom").value = e.nom;
  document.getElementById("ecole").value = e.ecole;
  document.getElementById("pays").value = e.pays;
  document.getElementById("classe").value = e.classe;
  document.getElementById("age").value = e.age;
  document.getElementById("dateNaissance").value = e.dateNaissance;
  
  indexEdit = index;
}

function rechercher() {
  let input = document.getElementById("search").value.toLowerCase();
  let rows = document.querySelectorAll("#tableEleves tr");
  
  rows.forEach(row => {
    let text = row.innerText.toLowerCase();
    row.style.display = text.includes(input) ? "" : "none";
  });
}

function afficherMessage(texte) {
  let message = document.getElementById("message");
  
  message.innerText = texte;
  message.classList.add("success");
  
  // Disparition après 5 secondes
  setTimeout(() => {
    message.classList.remove("success");
    message.innerText = "";
  }, 5000);
}
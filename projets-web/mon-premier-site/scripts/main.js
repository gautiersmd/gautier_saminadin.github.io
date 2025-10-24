const monImage = document.querySelector("img");

monImage.addEventListener("click", () => {
  const maSrc = monImage.getAttribute("src");
  if (maSrc === "images/myfoto.jpg") {
    monImage.setAttribute("src", "images/myfoto2.jpg");
  } else {
    monImage.setAttribute("src", "images/myfoto.jpg");
  }
});


let monBouton = document.querySelector("button");
let monTitre = document.querySelector("h1");

function definirNomUtilisateur() {
  const monNom = prompt("Veuillez saisir votre nom.");
   if (!monNom) {
    definirNomUtilisateur();
  } else {
  localStorage.setItem("nom", monNom);
  monTitre.textContent = `T'es beau, ${monNom}`;
  }
}

if (!localStorage.getItem("nom")) {
  definirNomUtilisateur();
} else {
  const nomEnregistre = localStorage.getItem("nom");
  monTitre.textContent = `T'es beau, ${nomEnregistre}`;
}

monBouton.addEventListener("click", () => {
  definirNomUtilisateur();
});
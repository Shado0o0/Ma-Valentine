const cadeaux = [
  { nom: "Ce que tu veux 🎁", image: "cad-peros.jpg" },
  { nom: "Boîte de chocolats  + Bouquet", image: "chocolat.jpg" },
  { nom: "Peluche + Bouquet", image: "peluche.jpg" }
];

const container = document.getElementById("gift");

// Mélange les cadeaux
const melanges = cadeaux.sort(() => 0.5 - Math.random()).slice(0, 3);

melanges.forEach(cadeau => {
  const div = document.createElement("div");

  div.innerHTML = `
    <h3>${cadeau.nom}</h3>
    <img src="${cadeau.image}" width="200">
  `;

  div.addEventListener("click", function () {
    localStorage.setItem("gift", cadeau.nom);
    window.location.href = "final.html";
  });

  container.appendChild(div);
});

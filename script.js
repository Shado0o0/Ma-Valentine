const noBtn = document.getElementById("no");

/* Quand la souris passe dessus */
noBtn.addEventListener("mouseenter", function() {

    // Largeur et hauteur de la fenêtre
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    // Position aléatoire
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});
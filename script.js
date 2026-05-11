let bouton = document.querySelector("#bouton");

bouton.addEventListener("click", function() {
  document.body.style.backgroundColor = "darkgreen";
  document.querySelector("h1").style.color = "white";
  bouton.textContent = "Cliqué !";
});
const imagens = document.querySelectorAll("#galeria img");

function trocar(event) {
  const principal = document.querySelector("#img-principal");
  const clicada = event.currentTarget;
  principal.src = clicada.src;
  principal.alt = clicada.alt;
}

function clique(item) {
  item.addEventListener("click", trocar);
}

imagens.forEach(clique);

let obras = [];
let galeria = document.getElementById("galeria");

fetch("data/artworks.json")
  .then(response => response.json())
  .then(data => {
    obras = data;
    mostrarGaleria(obras);
  });

function mostrarGaleria(lista) {
  galeria.innerHTML = "";
  lista.forEach(obra => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${obra.imagen}" alt="${obra.nombre}" onclick="abrirModal('${obra.imagen}', '${obra.nombre}')">
      <div class="info">
        <h3>${obra.nombre}</h3>
        <span class="corazon" onclick="toggleCorazon(this)">🤍</span>
      </div>
    `;
    galeria.appendChild(card);
  });
}

function toggleCorazon(el) {
  el.classList.toggle("liked");
  el.textContent = el.classList.contains("liked") ? "❤️" : "🤍";
}

function ordenarAZ() {
  const ordenado = [...obras].sort((a, b) => a.nombre.localeCompare(b.nombre));
  mostrarGaleria(ordenado);
}

function ordenarZA() {
  const ordenado = [...obras].sort((a, b) => b.nombre.localeCompare(a.nombre));
  mostrarGaleria(ordenado);
}

document.getElementById("busqueda").addEventListener("input", function () {
  const texto = this.value.toLowerCase();
  const filtrado = obras.filter(obra => obra.nombre.toLowerCase().includes(texto));
  mostrarGaleria(filtrado);
});

// Modal
function abrirModal(imagen, titulo) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("imgModal");
  const caption = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = imagen;
  caption.textContent = titulo;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

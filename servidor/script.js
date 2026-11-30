const API_URL = "https://api.tcgdex.net/v2/es/cards";
const CANTIDAD_TARJETAS = 8;

function calcularPrecio(indice) {
  const precios = [10, 15, 20];
  return precios[indice % precios.length];
}

async function cargarTarjetas(contenedor) {
  contenedor.innerHTML = "<p>Cargando tarjetas...</p>";

  try {
    const respuesta = await fetch(`${API_URL}?pagination:page=1&pagination:itemsPerPage=40`);
    if (!respuesta.ok) throw new Error("Error " + respuesta.status);

    const cartas = await respuesta.json();
    const conImagen = cartas.filter((c) => c.image).slice(0, CANTIDAD_TARJETAS);
    mostrarTarjetas(contenedor, conImagen);
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = "<p>No se pudieron cargar las tarjetas.</p>";
  }
}

function mostrarTarjetas(contenedor, cartas) {
  contenedor.innerHTML = "";

  cartas.forEach((carta, i) => {
    const precio = calcularPrecio(i).toFixed(2);
    const card = document.createElement("div");
    card.className = "producto-card";
    card.innerHTML = `
      <img src="${carta.image}/high.webp" alt="${carta.name}">
      <p class="nombre">${carta.name}</p>
      <p class="descripcion">Carta N° ${carta.localId} (${carta.id})</p>
      <p class="precio">$${precio}</p>
      <input type="number" class="cantidad" value="1" min="1" max="5" onkeydown="return false">
      <button class="añadir"
              data-id="${carta.id}"
              data-nombre="${carta.name}"
              data-precio="${precio}">
        Añadir al carrito
      </button>
    `;
    contenedor.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("producto");
  if (!contenedor) return;

  cargarTarjetas(contenedor);

  contenedor.addEventListener("click", (e) => {
    const boton = e.target.closest(".añadir");
    if (!boton) return;

    const card = boton.closest(".producto-card");

    // función que viene de carrito.js
    agregarAlCarrito({
      id: boton.dataset.id,
      nombre: boton.dataset.nombre,
      descripcion: card.querySelector(".descripcion").textContent,
      precio: parseFloat(boton.dataset.precio),
      imagen: card.querySelector("img").src,
      cantidad: parseInt(card.querySelector(".cantidad").value) || 1,
    });

    alert("¡Producto añadido al carrito!");
  });
});
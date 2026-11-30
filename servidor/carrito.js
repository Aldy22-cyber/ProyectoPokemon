function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = obtenerCarrito().reduce((s, p) => s + p.cantidad, 0);
  }
}

function agregarAlCarrito(producto) {
  const carrito = obtenerCarrito();
  const existente = carrito.find((p) => p.id === producto.id);

  if (existente) {
    existente.cantidad += producto.cantidad;
  } else {
    carrito.push(producto);
  }

  guardarCarrito(carrito);
  actualizarContador();
}

function mostrarCarrito(lista, totalEl) {
  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    lista.innerHTML = `<tr><td colspan="6" class="vacio">Tu carrito está vacío, agrega productos desde la página de productos.</td></tr>`;
    totalEl.textContent = "";
    return;
  }

  lista.innerHTML = carrito
    .map(
      (producto, index) => `
      <tr class="producto-card">
        <td><img src="${producto.imagen}" alt="${producto.nombre}" width="100"></td>
        <td>${producto.nombre}</td>
        <td>${producto.descripcion}</td>
        <td>${producto.cantidad}</td>
        <td>$${(producto.precio * producto.cantidad).toFixed(2)}</td>
        <td><button class="quitar" data-index="${index}">X</button></td>
      </tr>`
    )
    .join("");

  const total = carrito.reduce((suma, p) => suma + p.precio * p.cantidad, 0);
  totalEl.textContent = `$${total.toFixed(2)}`;
}

// ================= ARRANQUE =================
document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();

  const lista = document.getElementById("tabla_carrito");
  const totalEl = document.getElementById("total");

  if (lista && totalEl) {  
    mostrarCarrito(lista, totalEl);

    lista.addEventListener("click", (e) => {
      if (e.target.classList.contains("quitar")) {
        const carrito = obtenerCarrito();
        carrito.splice(e.target.dataset.index, 1);
        guardarCarrito(carrito);
        mostrarCarrito(lista, totalEl);
        actualizarContador();
      }
    });
  }
});

// Quitar un producto
lista.addEventListener("click", (e) => {
  if (e.target.classList.contains("quitar")) {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.splice(e.target.dataset.index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  }
});


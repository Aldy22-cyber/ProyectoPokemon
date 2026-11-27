document.addEventListener("DOMContentLoaded", () => mostrarCarrito());
document.addEventListener("DOMContentLoaded", actualizarContador);
const lista = document.getElementById("tabla_carrito");
const totalEl = document.getElementById("total");

function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {
    lista.innerHTML = "<p class='vacio'>Tu carrito está vacío, agrega productos desde la página de productos.</p>";
    totalEl.textContent = "";
    return;
  }


  lista.innerHTML = carrito
    .map(
      (producto, index) => `
      <tr class="item-carrito">
        <td><img src="${producto.imagen}" alt="${producto.nombre}" width="100"></td>
        <td>${producto.descripcion}</td>
        <td>${producto.cantidad}</td>
        <td>$${(producto.precio * producto.cantidad).toFixed(2)}</td>
        <td>
          <button class="quitar" data-index="${index}"> X </button>
        </td>
      </tr>
    `
    )
    .join("");

  const total = carrito.reduce((suma, p) => suma + (p.precio * p.cantidad), 0);
  totalEl.textContent = ` $${total.toFixed(2)}`;


}

// Quitar un producto
lista.addEventListener("click", (e) => {
  if (e.target.classList.contains("quitar")) {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.splice(e.target.dataset.index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  }
});

mostrarCarrito();

function actualizarContador() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length;
  }
}

actualizarContador();

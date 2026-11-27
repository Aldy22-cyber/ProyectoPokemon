const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

document.querySelectorAll(".añadir").forEach((boton) => {
  boton.addEventListener("click", () => {
    const producto = {
      id: boton.dataset.id,
      nombre: boton.dataset.nombre,
      precio: parseFloat(boton.dataset.precio),
      cantidad: parseInt(boton.previousElementSibling.value) || 1,
    };

    carrito.push(producto);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert("¡Producto añadido al carrito!");
  });
});





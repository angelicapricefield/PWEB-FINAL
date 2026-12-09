// Arreglo para almacenar los productos ingresados al carrito
let carrito = [];

document.addEventListener("DOMContentLoaded", () => {
    const botonesAgregar = document.querySelectorAll(".btn-agregar");
    const btnVaciar = document.getElementById("btn-vaciar");

    // Asignar evento a cada botón "Agregar al carrito"
    botonesAgregar.forEach((boton) => {
        boton.addEventListener("click", () => {
            const nombre = boton.getAttribute("data-nombre");
            const precio = parseFloat(boton.getAttribute("data-precio"));

            // Agregar producto al carrito
            agregarAlCarrito(nombre, precio);

            // Cambiar apariencia del botón de naranja a azul
            boton.classList.add("agregado");
            boton.textContent = "✓ Agregado al carrito";
        });
    });

    // Evento para vaciar el carrito y restaurar botones a naranja
    btnVaciar.addEventListener("click", () => {
        carrito = [];
        actualizarCarritoUI();

        botonesAgregar.forEach((boton) => {
            boton.classList.remove("agregado");
            boton.textContent = "Agregar al carrito";
        });
    });
});

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: precio });
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const listaHTML = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total-pagar");
    
    listaHTML.innerHTML = "";
    let sumaTotal = 0;

    if (carrito.length === 0) {
        listaHTML.innerHTML = '<li class="vacio">El carrito está vacío.</li>';
    } else {
        for (let i = 0; i < carrito.length; i++) {
            const item = carrito[i];
            sumaTotal += item.precio;

            const li = document.createElement("li");
            li.innerHTML = `
                <span>${item.nombre}</span>
                <span>$${item.precio.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
            `;
            listaHTML.appendChild(li);
        }
    }

    totalElemento.textContent = "$" + sumaTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 });
}

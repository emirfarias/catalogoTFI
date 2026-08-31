
let todosLosProductos = [];

let carrito = [];

let productoActual = null;

async function obtenerProductos() {

    const response = await fetch("https://fakestoreapi.com/products");

    const productos = await response.json();

    const contenedor = document.getElementById("productos");    
    
    todosLosProductos = productos;

    cargarCategorias(productos);

    mostrarProductos(productos);


}

function mostrarProductos(productos) {

    const contenedor = document.getElementById("productos");

    contenedor.innerHTML = "";

    productos.forEach(producto => {

        contenedor.innerHTML += `
            <div class="tienda-1" onclick="mostrarDetalle(${producto.id})">

                <img src="${producto.image}" width="250" alt="">

                <h3>${producto.title}</h3>

                <p class="precio">$${producto.price}</p>

                <p>${producto.category}</p>

            </div>
        `;
    });
}


function mostrarDetalle(id) {

    const producto = todosLosProductos.find( p => p.id === id );

    productoActual = producto;


    document.getElementById("modal-img").src = producto.image;

    document.getElementById("modal-titulo").textContent = producto.title;

    document.getElementById("modal-descripcion").textContent = producto.description;

    document.getElementById("modal-categoria").textContent = "Categoría: " + producto.category;

    document.getElementById("modal-precio").textContent = "$" + producto.price;

    document.getElementById("modal").style.display = "flex";
}






document.addEventListener("DOMContentLoaded", () => {

    document.querySelector(".cerrar").addEventListener("click", () => {
        
        document.getElementById("modal").style.display = "none";
    
    });


    document.getElementById("btn-carrito").addEventListener("click", agregarAlCarrito);

    document.getElementById("abrir-carrito").addEventListener("click", mostrarCarrito);

    document.getElementById("cerrar-carrito").addEventListener("click", () => {

        document.getElementById("carrito").style.right = "-400px";

    });


    
    const modal = document.getElementById("modal");

    modal.addEventListener("click", (e) => {

        if (e.target === modal) {
            modal.style.display = "none";
        }

    });
    
});








function agregarAlCarrito() {
    
    /*document.getElementById("btn-carrito").addEventListener("click", () => {

        carrito.push(productoActual);

        alert("Producto agregado al carrito");

        console.log(carrito);

    });*/

    const existente = carrito.find(item => item.producto.id === productoActual.id);
    
    if(existente){

        existente.cantidad++;

    }else{

        carrito.push({
            producto: productoActual,
            cantidad:1
        });

    }

    mostrarCarrito();

    actualizarCarrito();

    /*document.getElementById("modal").style.display = "none";*/

}



function mostrarCarrito(){

    document.getElementById("carrito").style.right = "0";

    console.log("CARRITO");

    let total = 0;

    carrito.forEach(item => {

        console.log(item.producto.title);

        console.log(item.producto.title +" x" + item.cantidad);

        total += item.producto.price * item.cantidad;


    });

    console.log("Total: $" + total.toFixed(2));
}



function actualizarCarrito(){

    const lista = document.getElementById("lista-carrito");

    lista.innerHTML = "";

    let total = 0;

    carrito.forEach(item => {

        lista.innerHTML += `
            <div class="item-carrito">

                <h4>${item.producto.title}</h4>

                <p>Cantidad: ${item.cantidad}</p>

                <p>$${(item.producto.price * item.cantidad).toFixed(2)}</p>

            </div>
        `;

        total += item.producto.price * item.cantidad;

    });

    document.getElementById("total").textContent = "Total: $" + total.toFixed(2);

}









function cargarCategorias(productos) {

    const select = document.getElementById("categoria");

    const categorias = [
        ...new Set(productos.map(producto => producto.category))
    ];

    categorias.forEach(categoria => {

        const option = document.createElement("option");

        option.value = categoria;
        option.textContent = categoria;

        select.appendChild(option);
    });

    select.addEventListener("change", filtrarProductos);
}



function filtrarProductos() {

    const categoriaSeleccionada = document.getElementById("categoria").value;

    if (categoriaSeleccionada === "todas") {

        mostrarProductos(todosLosProductos);

    } else {

        const filtrados = todosLosProductos.filter(producto => producto.category === categoriaSeleccionada);

        mostrarProductos(filtrados);
    }
}

obtenerProductos();


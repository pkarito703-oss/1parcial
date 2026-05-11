// AL CARGAR PAGINA
document.addEventListener("DOMContentLoaded", mostrarLibros);

function crearLibro() {

    document.getElementById('divAgregarLibro').style.display = 'block';

}

function calcularAjuste(estadoConservacion) {

    let ajuste = 0;

    if (estadoConservacion == 'N') {

        ajuste = 30000;

    } else if (estadoConservacion == 'B') {

        ajuste = 20000;

    } else if (estadoConservacion == 'R') {

        ajuste = 10000;

    } else if (estadoConservacion == 'D') {

        ajuste = 0;

    }

    return ajuste;

}

function calcularPrecioVenta(precioBase, estadoConservacion) {

    let ajuste = calcularAjuste(estadoConservacion);

    let precioVenta = parseFloat(precioBase) + ajuste;

    return precioVenta;

}


function hallarTotalVentas() {

    let libros = JSON.parse(localStorage.getItem('libros')) || [];

    let totalVentas = 0;

    libros.forEach(libro => {

        totalVentas += calcularPrecioVenta(
            libro.precioBase,
            libro.estadoConservacion
        );

    });

    return totalVentas;

}


document.getElementById('formLibro').addEventListener('submit', function (e) {

    e.preventDefault();

    let libro = new Libro(

        document.getElementById('isbn').value,
        document.getElementById('titulo').value,
        document.getElementById('autor').value,
        document.getElementById('precioBase').value,
        document.getElementById('estadoConservacion').value

    );

    let libros = JSON.parse(localStorage.getItem('libros')) || [];

    libros.push(libro);

    localStorage.setItem('libros', JSON.stringify(libros));

    alert("Libro agregado correctamente");

    mostrarLibros();


    document.getElementById('formLibro').reset();

});


function mostrarLibros() {

    const tbody = document.querySelector('#tablaLibros tbody');

    tbody.innerHTML = '';
    let libros = JSON.parse(localStorage.getItem('libros')) || [];

    libros.forEach((libro, index) => {

        let precioVenta = calcularPrecioVenta(
            libro.precioBase,
            libro.estadoConservacion
        );

        let fila = `

            <tr>

                <td>${index + 1}</td>

                <td>${libro.isbn}</td>

                <td>${libro.titulo}</td>

                <td>${libro.autor}</td>

                <td>$ ${libro.precioBase}</td>

                <td>${libro.estadoConservacion}</td>

                <td>$ ${precioVenta}</td>

            </tr>

        `;

        tbody.innerHTML += fila;

    });

document.getElementById('TotalVentas').innerHTML =
    "Total Ventas: $ " + hallarTotalVentas();

}
function BuscarLibro() {

    let dato = document.getElementById("buscarLibro").value.toLowerCase();

    let libros = JSON.parse(localStorage.getItem('libros')) || [];

    let libroEncontrado = libros.find(libro =>

        libro.isbn.toLowerCase().includes(dato) ||
        libro.titulo.toLowerCase().includes(dato) ||
        libro.autor.toLowerCase().includes(dato)

    );

    let resultado = document.getElementById("resultadoBusqueda");

    if (libroEncontrado) {

        resultado.innerHTML = `

            <div class="alert alert-success">

                <p><strong>ISBN:</strong> ${libroEncontrado.isbn}</p>

                <p><strong>Título:</strong> ${libroEncontrado.titulo}</p>

                <p><strong>Autor:</strong> ${libroEncontrado.autor}</p>

                <p><strong>Precio Base:</strong> $ ${libroEncontrado.precioBase}</p>

                <p><strong>Estado:</strong> ${libroEncontrado.estadoConservacion}</p>

                <p><strong>Precio Venta:</strong> 
                    $ ${calcularPrecioVenta(
                        libroEncontrado.precioBase,
                        libroEncontrado.estadoConservacion
                    )}
                </p>

            </div>

        `;

    } else {

        resultado.innerHTML = `

            <div class="alert alert-danger">

                No se encontró ningún libro.

            </div>

        `;

    }

}
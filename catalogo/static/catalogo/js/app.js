document.addEventListener('DOMContentLoaded', () => {
    const buscador = document.getElementById('buscador');
    const contenedor = document.getElementById('listado');

    if (!buscador || !contenedor) return;

    let temporizador;

    buscador.addEventListener('input', () => {
        clearTimeout(temporizador);
        const texto = buscador.value.trim();

        temporizador = setTimeout(() => {
            buscarProductos(texto);
        }, 300);
    });

    async function buscarProductos(texto) {
        try {
            const respuesta = await fetch(
                `/api/productos/?q=${encodeURIComponent(texto)}`
            );

            if (!respuesta.ok) {
                throw new Error('Error en el servidor');
            }

            const datos = await respuesta.json();
            pintarResultados(datos.resultados);
        } catch (error) {
            console.error('No se pudo consultar:', error);
        }
    }

    function pintarResultados(lista) {
        contenedor.replaceChildren();

        if (lista.length === 0) {
            const mensaje = document.createElement('p');
            mensaje.className = 'text-muted';
            mensaje.textContent = 'Sin resultados.';
            contenedor.appendChild(mensaje);
            return;
        }

        lista.forEach(producto => {
            const columna = document.createElement('div');
            columna.className = 'col-12 col-md-6 col-lg-4';

            const tarjeta = document.createElement('article');
            tarjeta.className = 'card h-100 shadow-sm';

            const cuerpo = document.createElement('div');
            cuerpo.className = 'card-body d-flex flex-column';

            const titulo = document.createElement('h2');
            titulo.className = 'h5 card-title';
            titulo.textContent = producto.nombre;

            const precio = document.createElement('p');
            precio.className = 'card-text fs-5';
            precio.textContent = '$' + producto.precio.toLocaleString('es-CO');

            const estado = document.createElement('span');
            estado.className = producto.disponible
                ? 'badge bg-success align-self-start'
                : 'badge bg-danger align-self-start';
            estado.textContent = producto.disponible ? 'Disponible' : 'Agotado';

            const enlace = document.createElement('a');
            enlace.href = `/producto/${producto.id}/`;
            enlace.className = 'btn btn-success btn-sm mt-auto align-self-start';
            enlace.textContent = 'Ver más';

            cuerpo.append(titulo, precio, estado, enlace);
            tarjeta.appendChild(cuerpo);
            columna.appendChild(tarjeta);
            contenedor.appendChild(columna);
        });
    }
});

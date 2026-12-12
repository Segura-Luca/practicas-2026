/**
 * Componente: Punto 3 del TP
 * Obtiene el directorio completo de usuarios de la API y mantiene una copia en memoria.
 * Al escribir en el campo de búsqueda, filtra instantáneamente el array por nombre
 * y muestra únicamente las coincidencias en pantalla.
 */

import { getWithFetch } from '../services/fetchService.js';
import { getWithAxios } from '../services/axiosService.js';
import { mostrarInfoModal } from '../ui.js';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Almacén en memoria del directorio completo para filtrado ultrarrápido
let listaUsuariosCompleta = [];

/**
 * Inicializa el buscador en tiempo real y realiza la carga inicial de datos.
 */
export function initPunto3() {
    const inputBuscar = document.getElementById('inputBuscarP3');
    const btnRecargar = document.getElementById('btnRecargarP3');
    const radiosTech = document.querySelectorAll('input[name="tech-p3"]');

    // Cargar la lista por primera vez (por defecto con Fetch)
    cargarDirectorioUsuarios('fetch');

    // Si el usuario cambia el selector de tecnología, recargamos usando esa tecnología
    radiosTech.forEach(radio => {
        radio.addEventListener('change', (e) => {
            cargarDirectorioUsuarios(e.target.value);
        });
    });

    // Evento para botón de recarga manual
    btnRecargar.addEventListener('click', () => {
        const tech = document.querySelector('input[name="tech-p3"]:checked').value;
        inputBuscar.value = '';
        cargarDirectorioUsuarios(tech);
    });

    // Evento clave: filtrar dinámicamente conforme el usuario escribe en el teclado
    inputBuscar.addEventListener('input', (evento) => {
        const termino = evento.target.value.trim().toLowerCase();
        filtrarYRenderizar(termino);
    });
}

/**
 * Consulta la API externa y almacena el resultado en la variable global del módulo.
 * @param {string} tecnologia - "fetch" o "axios"
 */
async function cargarDirectorioUsuarios(tecnologia) {
    const loader = document.getElementById('loaderP3');
    const contenedor = document.getElementById('resultadosP3');
    const estado = document.getElementById('estadoBuscadorP3');
    const conteo = document.getElementById('conteoResultadosP3');

    loader.classList.remove('d-none');
    contenedor.innerHTML = '';
    estado.textContent = `Consultando mediante ${tecnologia.toUpperCase()}...`;
    conteo.textContent = 'Calculando...';

    try {
        if (tecnologia === 'fetch') {
            listaUsuariosCompleta = await getWithFetch(API_URL);
        } else {
            listaUsuariosCompleta = await getWithAxios(API_URL);
        }

        loader.classList.add('d-none');
        estado.textContent = `Base cargada vía ${tecnologia.toUpperCase()} (${listaUsuariosCompleta.length} registros totales)`;
        
        // Renderizar la totalidad inicial sin filtros
        filtrarYRenderizar('');

    } catch (error) {
        loader.classList.add('d-none');
        estado.textContent = 'Error al cargar directorio.';
        conteo.textContent = '0 resultados';
        mostrarInfoModal("Error de Directorio", "No se pudo recuperar la lista de usuarios para el buscador.", true);
    }
}

/**
 * Filtra el array en memoria comparando el texto ingresado con el nombre de usuario
 * e inyecta el código HTML resultante.
 * @param {string} busqueda - Subcadena a buscar en los nombres.
 */
function filtrarYRenderizar(busqueda) {
    const contenedor = document.getElementById('resultadosP3');
    const conteo = document.getElementById('conteoResultadosP3');

    // Aplicar función filter() nativa de JavaScript
    const coincidencias = listaUsuariosCompleta.filter(usuario => {
        return usuario.name.toLowerCase().includes(busqueda);
    });

    // Actualizar indicador de coincidencias
    conteo.textContent = `${coincidencias.length} usuario(s) encontrado(s)`;

    contenedor.innerHTML = '';

    // Si la búsqueda no arroja ningún resultado
    if (coincidencias.length === 0) {
        contenedor.innerHTML = `
            <div class="col-12 text-center py-5 text-muted">
                <i class="bi bi-search display-3 d-block mb-3 opacity-50"></i>
                <h5>No hay coincidencias</h5>
                <p class="small mb-0">No se encontraron usuarios cuyo nombre contenga "<strong>${busqueda}</strong>".</p>
            </div>
        `;
        return;
    }

    // Dibujar las tarjetas filtradas
    coincidencias.forEach(usr => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 fade-in';

        col.innerHTML = `
            <div class="card h-100 border shadow-sm rounded-4 p-3 bg-body">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <span class="badge bg-secondary-subtle text-secondary rounded-pill small">#${usr.id}</span>
                        <small class="text-primary fw-semibold"><i class="bi bi-globe me-1"></i>${usr.website}</small>
                    </div>
                    <h5 class="fw-bold mb-1 text-body">${resaltarCoincidencia(usr.name, busqueda)}</h5>
                    <p class="text-muted small mb-3">@${usr.username}</p>
                    <hr class="my-2 opacity-10">
                    <div class="small d-flex flex-column gap-1 mt-2">
                        <span><i class="bi bi-envelope text-secondary me-2"></i>${usr.email}</span>
                        <span><i class="bi bi-geo-alt text-secondary me-2"></i>${usr.address.city} (${usr.address.street})</span>
                        <span><i class="bi bi-building text-secondary me-2"></i>${usr.company.name}</span>
                    </div>
                </div>
            </div>
        `;
        contenedor.appendChild(col);
    });
}

/**
 * Función decorativa: resalta en color el texto que coincide con la búsqueda.
 */
function resaltarCoincidencia(texto, busqueda) {
    if (!busqueda) return texto;
    const regex = new RegExp(`(${busqueda})`, 'gi');
    return texto.replace(regex, '<mark class="bg-warning-subtle text-warning-emphasis px-1 rounded">$1</mark>');
}

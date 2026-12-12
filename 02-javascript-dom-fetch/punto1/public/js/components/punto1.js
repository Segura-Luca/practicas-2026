/**
 * Componente: Punto 1 del TP
 * Obtiene datos de la API pública jsonplaceholder y renderiza en tarjetas
 * los nombres completos y los correos electrónicos de los usuarios.
 * Permite alternar dinámicamente entre Fetch y Axios.
 */

import { getWithFetch } from '../services/fetchService.js';
import { getWithAxios } from '../services/axiosService.js';
import { mostrarInfoModal } from '../ui.js';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Configura los eventos e interruptores de tecnología para el Punto 1.
 */
export function initPunto1() {
    const btnObtener = document.getElementById('btnObtenerP1');
    const badgeTech = document.getElementById('badgeTechP1');
    const radiosTech = document.querySelectorAll('input[name="tech-p1"]');

    // Actualizar medalla cuando el usuario cambia el selector (Fetch vs Axios)
    radiosTech.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const tech = e.target.value.toUpperCase();
            badgeTech.textContent = `Modo actual: ${tech}`;
            badgeTech.className = tech === 'FETCH' 
                ? 'badge bg-info-subtle text-info border border-info-subtle px-3 py-2 rounded-pill'
                : 'badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill';
        });
    });

    // Evento de botón para solicitar usuarios
    btnObtener.addEventListener('click', async () => {
        const techSeleccionada = document.querySelector('input[name="tech-p1"]:checked').value;
        await cargarYRenderizarUsuarios(techSeleccionada);
    });
}

/**
 * Realiza la petición con el servicio correspondiente y renderiza las tarjetas.
 * @param {string} tecnologia - "fetch" o "axios"
 */
async function cargarYRenderizarUsuarios(tecnologia) {
    const contenedor = document.getElementById('resultadosP1');
    const loader = document.getElementById('loaderP1');

    contenedor.innerHTML = '';
    loader.classList.remove('d-none');

    try {
        let usuarios = [];
        
        // Determinar qué función de servicio ejecutar
        if (tecnologia === 'fetch') {
            usuarios = await getWithFetch(API_URL);
        } else {
            usuarios = await getWithAxios(API_URL);
        }

        loader.classList.add('d-none');

        // Validar si recibimos datos
        if (!usuarios || usuarios.length === 0) {
            contenedor.innerHTML = `<div class="col-12 text-center text-muted">No se encontraron usuarios disponibles.</div>`;
            return;
        }

        // Renderizar dinámicamente cada usuario en columnas responsive de Bootstrap
        usuarios.forEach(usuario => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-4';

            col.innerHTML = `
                <div class="card h-100 border shadow-sm rounded-4 p-3 user-card">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex align-items-center gap-3 mb-3">
                                <div class="avatar-circle bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style="width: 45px; height: 45px; font-size: 1.2rem;">
                                    ${usuario.name.charAt(0)}
                                </div>
                                <div>
                                    <h6 class="fw-bold mb-0 text-truncate" title="${usuario.name}">${usuario.name}</h6>
                                    <small class="text-secondary"><i class="bi bi-person-badge me-1"></i> ID: ${usuario.id}</small>
                                </div>
                            </div>
                        </div>
                        <div class="bg-body-tertiary rounded-3 p-2 text-truncate small border">
                            <i class="bi bi-envelope-at-fill text-primary me-2"></i>
                            <a href="mailto:${usuario.email}" class="text-decoration-none text-body fw-medium">${usuario.email}</a>
                        </div>
                    </div>
                </div>
            `;
            contenedor.appendChild(col);
        });

    } catch (error) {
        loader.classList.add('d-none');
        mostrarInfoModal("Error de Conexión", "Hubo un problema al intentar obtener los datos de la API pública. Intente nuevamente.", true);
    }
}

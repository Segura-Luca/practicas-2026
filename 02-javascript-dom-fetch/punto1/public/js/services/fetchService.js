/**
 * Módulo de Servicio: Fetch API
 * Proporciona métodos reutilizables para realizar peticiones HTTP (GET y POST)
 * utilizando la API nativa Fetch del navegador.
 */

/**
 * Realiza una petición GET al endpoint especificado.
 * @param {string} url - Dirección web de la API a consultar.
 * @returns {Promise<any>} Promesa que resuelve con los datos en formato JSON.
 */
export async function getWithFetch(url) {
    try {
        const respuesta = await fetch(url);
        
        // Verificar si la respuesta HTTP es exitosa (código 200-299)
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        // Parsear y retornar el cuerpo de la respuesta en JSON
        const datos = await respuesta.json();
        return datos;
    } catch (error) {
        console.error("Error en petición GET (Fetch):", error);
        throw error;
    }
}

/**
 * Realiza una petición POST enviando datos en formato JSON.
 * @param {string} url - Endpoint destino.
 * @param {object} payload - Objeto JavaScript con la información a enviar.
 * @returns {Promise<any>} Promesa que resuelve con la respuesta del servidor.
 */
export async function postWithFetch(url, payload) {
    try {
        const respuesta = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            },
            body: JSON.stringify(payload)
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP POST: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        return datos;
    } catch (error) {
        console.error("Error en petición POST (Fetch):", error);
        throw error;
    }
}

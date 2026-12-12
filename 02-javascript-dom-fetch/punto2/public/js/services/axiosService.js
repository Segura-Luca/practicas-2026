/**
 * Módulo de Servicio: Axios
 * Proporciona métodos reutilizables para realizar peticiones HTTP (GET y POST)
 * utilizando la librería Axios cargada en la aplicación.
 */

/**
 * Realiza una petición GET utilizando Axios.
 * @param {string} url - Dirección web de la API a consultar.
 * @returns {Promise<any>} Promesa que resuelve directamente con los datos (data).
 */
export async function getWithAxios(url) {
    try {
        // Axios automáticamente transforma la respuesta JSON y la coloca en el atributo .data
        const respuesta = await axios.get(url);
        return respuesta.data;
    } catch (error) {
        console.error("Error en petición GET (Axios):", error);
        throw error;
    }
}

/**
 * Realiza una petición POST enviando datos mediante Axios.
 * @param {string} url - Endpoint destino.
 * @param {object} payload - Objeto JavaScript con la información a enviar.
 * @returns {Promise<any>} Promesa que resuelve con la respuesta procesada del servidor.
 */
export async function postWithAxios(url, payload) {
    try {
        // Axios serializa automáticamente el objeto JavaScript a JSON
        const respuesta = await axios.post(url, payload);
        return respuesta.data;
    } catch (error) {
        console.error("Error en petición POST (Axios):", error);
        throw error;
    }
}

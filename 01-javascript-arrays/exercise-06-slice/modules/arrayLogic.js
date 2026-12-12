// Estas herramientas sirven para sacar una "copia" de un pedazo de la lista
// ¡Ojo! La lista original no cambia, solo estamos sacando un recorte.

// Esta herramienta recorta la lista desde una posición hasta otra
export const getSlice = (lista, desdeDonde, hastaDonde) => {
    // .slice() toma el pedazo que le pedimos y nos da una lista nueva con eso
    return lista.slice(desdeDonde, hastaDonde);
};

// Esta herramienta saca una copia de los últimos elementos que le pidamos
export const getLastN = (lista, cuantosUltimos) => {
    // Usamos el signo menos (-) para empezar a contar desde el final de la lista
    return lista.slice(-cuantosUltimos);
};

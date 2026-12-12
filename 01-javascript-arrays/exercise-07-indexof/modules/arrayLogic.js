// Estas herramientas sirven para saber en qué lugar de la lista está algo

// Esta herramienta busca la posición exacta de un objeto
export const findIndex = (lista, queBusco) => {
    // .indexOf() nos dice el número de posición. 
    // Si no lo encuentra, nos da un -1.
    return lista.indexOf(queBusco);
};

// Esta herramienta arma un mensaje amigable sobre la búsqueda
export const getSearchMessage = (lista, queBusco) => {
    const posicion = lista.indexOf(queBusco);
    // Si la posición es -1, significa que no está en la lista
    if (posicion === -1) {
        return `Error: "${queBusco}" no se encuentra en el listado.`;
    }
    // Si lo encontró, decimos en qué número de lugar está
    return `Encontrado: "${queBusco}" está en la posición ${posicion}.`;
};

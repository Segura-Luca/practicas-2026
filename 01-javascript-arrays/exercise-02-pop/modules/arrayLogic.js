// Este archivo tiene las "herramientas" para quitar cosas de una lista

// Esta herramienta quita lo último que haya en la lista
export const removeLast = (lista) => {
    // .pop() saca el último elemento y nos lo devuelve para que sepamos qué era
    return lista.pop();
};

// Esta herramienta vacía la lista por completo, una por una
export const clearWithWhile = (lista) => {
    // Mientras la lista no esté vacía...
    while (lista.length > 0) {
        // ...seguimos sacando el último elemento
        lista.pop();
    }
    // Al final la lista queda limpia
    return lista;
};

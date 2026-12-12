// Estas herramientas sirven para poner la lista en orden (de menor a mayor o alfabéticamente)

// Esta herramienta ordena los números de menor a mayor
export const sortNumbers = (lista) => {
    // Usamos [...lista] para no desordenar la lista original, sino hacer una copia nueva
    return [...lista].sort((a, b) => a - b);
};

// Esta herramienta ordena las palabras de la A a la Z
export const sortWords = (lista) => {
    return [...lista].sort();
};

// Esta herramienta ordena a las personas poniendo primero a los más jóvenes
export const sortByAge = (lista) => {
    // Comparamos las edades para decidir quién va primero
    return [...lista].sort((a, b) => a.edad - b.edad);
};

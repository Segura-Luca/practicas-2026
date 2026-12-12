// Estas herramientas sirven para "limpiar" la lista y dejar solo lo que nos interesa
// Se crea una lista nueva que solo contiene lo que pase el filtro.

// Esta herramienta deja pasar solo los números que sean más grandes que un mínimo
export const filterGreaterThan = (lista, minimo) => {
    // .filter() revisa cada elemento y lo deja si cumple la condición
    return lista.filter(numero => numero > minimo);
};

// Esta herramienta deja solo las palabras que tengan muchas letras
export const filterLongWords = (palabras, largoMinimo) => {
    return palabras.filter(palabra => palabra.length > largoMinimo);
};

// Esta herramienta busca en la lista de usuarios y solo deja a los que están "activos"
export const filterActiveUsers = (usuarios) => {
    // Si el usuario tiene la marca de 'activo', se queda en la lista nueva
    return usuarios.filter(usuario => usuario.activo);
};

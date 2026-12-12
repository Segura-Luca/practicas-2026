// Estas herramientas sirven para quitar, poner o cambiar cosas en CUALQUIER lugar de la lista

// Esta herramienta quita una cantidad de cosas desde una posición específica
export const removeItems = (lista, dondeEmpieza, cuantosQuito) => {
    // .splice() busca la posición 'dondeEmpieza' y borra 'cuantosQuito'
    return lista.splice(dondeEmpieza, cuantosQuito);
};

// Esta herramienta mete cosas nuevas en un lugar específico sin borrar nada
export const insertItems = (lista, dondeEmpieza, ...cosasNuevas) => {
    // El '0' en el medio significa "no borres nada, solo mete lo nuevo"
    lista.splice(dondeEmpieza, 0, ...cosasNuevas);
    return lista;
};

// Esta herramienta cambia unas cosas por otras en un lugar específico
export const replaceItems = (lista, dondeEmpieza, cuantosQuito, ...cosasNuevas) => {
    // Buscamos la posición, borramos lo viejo y metemos lo nuevo en el mismo lugar
    lista.splice(dondeEmpieza, cuantosQuito, ...cosasNuevas);
    return lista;
};

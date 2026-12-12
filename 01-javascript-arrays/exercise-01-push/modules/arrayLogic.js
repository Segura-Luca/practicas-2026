// Esta pieza de código se encarga de las operaciones matemáticas o de listas
// No sabe nada de la pantalla, solo de cómo manejar los datos.

// Función para guardar algo nuevo al final de nuestra lista
export const addElement = (lista, cosaNueva) => {
    // Usamos .push() para meter la 'cosaNueva' al final de la 'lista'
    lista.push(cosaNueva);
    // Devolvemos la lista ya actualizada
    return lista;
};

// Función para comparar dos números y saber si el primero le gana al segundo
export const isGreater = (numeroActual, numeroAnterior) => {
    // Devuelve 'verdadero' si el actual es más grande, o 'falso' si no lo es
    return numeroActual > numeroAnterior;
};

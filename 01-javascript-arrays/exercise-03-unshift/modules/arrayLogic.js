// Aquí tenemos las herramientas para poner cosas al principio de la lista

// Esta herramienta mete cosas nuevas al "frente" de la fila
export const addAtStart = (lista, ...cosas) => {
    // .unshift() empuja todo hacia atrás y pone lo nuevo al inicio
    return lista.unshift(...cosas);
};

// Esta herramienta ayuda a mostrar los nombres de usuarios con un circulito verde
export const formatUsers = (usuarios) => {
    // Si hay alguien, pegamos los nombres con una coma y el círculo
    // Si no hay nadie, decimos que la lista está vacía
    return usuarios.length > 0 ? usuarios.join(' 🟢, ') + ' 🟢' : 'Nadie conectado';
};

// Estas herramientas sirven para sacar lo primero que hay en una lista

// Esta herramienta quita lo que esté al puro principio
export const removeFirst = (lista) => {
    // .shift() saca el primer elemento y mueve todos los demás un lugar hacia adelante
    return lista.shift();
};

// Esta herramienta simula atender a alguien en una fila (cola)
export const processQueue = (fila) => {
    // Sacamos al primero de la fila
    const proximo = fila.shift();
    // Si había alguien, avisamos a quién atendemos. Si no, decimos que no hay nadie.
    return proximo ? `Atendiendo a: ${proximo}` : 'No hay nadie en la cola';
};

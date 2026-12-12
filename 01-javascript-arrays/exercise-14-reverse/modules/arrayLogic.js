// Estas herramientas sirven para poner la lista al revés (de atrás para adelante)

// Esta herramienta invierte el orden de los elementos de la lista
export const reverseArray = (lista) => {
    // .reverse() pone lo último al principio y lo primero al final
    return [...lista].reverse();
};

// Esta herramienta invierte una palabra o frase
export const reverseString = (texto) => {
    // 1. .split('') desarma la palabra en letras
    // 2. .reverse() pone las letras al revés
    // 3. .join('') vuelve a armar la palabra
    return texto.split('').reverse().join('');
};

// Estas herramientas sirven para saber si algo ESTÁ o NO ESTÁ en la lista

// Esta herramienta responde con un SÍ o un NO si encuentra lo que buscas
export const checkExists = (lista, queBusco) => {
    // .includes() devuelve 'verdadero' si lo encuentra, o 'falso' si no
    return lista.includes(queBusco);
};

// Esta herramienta verifica si un número está y luego suma todo
export const verifyAndSum = (lista, numero) => {
    // Si el número está en la lista...
    if (lista.includes(numero)) {
        // Sumamos todos los números que hay en la lista
        const sumaTotal = lista.reduce((acumulado, actual) => acumulado + actual, 0);
        return `El número ${numero} existe. La suma total es: ${sumaTotal}`;
    }
    // Si no estaba, avisamos que no hicimos nada
    return `El número ${numero} no existe en el array. No se sumó.`;
};

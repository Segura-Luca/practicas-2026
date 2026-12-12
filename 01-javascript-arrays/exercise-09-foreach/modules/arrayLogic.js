// Estas herramientas sirven para "recorrer" la lista y hacer algo con cada elemento

// Esta herramienta saluda a todas las personas de la lista
export const greetAll = (nombres, queHacer) => {
    // .forEach() va uno por uno y ejecuta la acción que le pidamos
    nombres.forEach(nombre => queHacer(`¡Hola, ${nombre}!`));
};

// Esta herramienta toma los números y nos da el doble de cada uno
export const doubleNumbers = (numeros, queHacer) => {
    // A cada número lo multiplicamos por 2
    numeros.forEach(num => queHacer(num * 2));
};

// Esta herramienta arma una frase con el nombre y la edad de cada persona
export const showInfo = (personas, queHacer) => {
    // Sacamos los datos de cada persona y armamos el texto
    personas.forEach(persona => queHacer(`${persona.nombre} tiene ${persona.edad} años`));
};

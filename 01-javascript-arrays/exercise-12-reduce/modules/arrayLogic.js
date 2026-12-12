// Estas herramientas sirven para "resumir" toda una lista en un solo valor o resultado final

// Esta herramienta suma todos los números de la lista y nos da el total
export const sumAll = (lista) => {
    // .reduce() va acumulando los valores. Empezamos en 0.
    return lista.reduce((acumulado, actual) => acumulado + actual, 0);
};

// Esta herramienta multiplica todos los números entre sí
export const multiplyAll = (lista) => {
    // Empezamos en 1 (porque si empezamos en 0, todo daría 0)
    return lista.reduce((acumulado, actual) => acumulado * actual, 1);
};

// Esta herramienta calcula el total a pagar de un carrito de compras
export const sumPrices = (productos) => {
    // Entramos a cada producto, buscamos su precio y lo vamos sumando al total
    return productos.reduce((total, producto) => total + producto.precio, 0);
};

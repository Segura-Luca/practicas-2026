// Estas herramientas sirven para transformar una lista en OTRA lista nueva
// Cada elemento de la lista original se convierte en algo diferente.

// Esta herramienta toma números y nos da una lista nueva con el resultado de la multiplicación
export const multiplyBy = (lista, porCuanto) => {
    // .map() crea una copia transformada de la lista
    return lista.map(numero => numero * porCuanto);
};

// Esta herramienta pone todos los textos en mayúsculas
export const toUpperCaseArray = (textos) => {
    return textos.map(texto => texto.toUpperCase());
};

// Esta herramienta calcula el impuesto (IVA) de una lista de precios
export const calculateIVA = (precios, impuesto = 0.21) => {
    // Por cada precio, creamos un "paquete" con el detalle
    return precios.map(precio => ({
        original: precio,
        iva: precio * impuesto,
        total: precio * (1 + impuesto)
    }));
};

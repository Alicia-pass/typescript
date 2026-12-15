
// Comproabar si un valor es un número válido
function esNumeroValido(valor: number): boolean {
    return typeof valor === 'number' && Number.isFinite(valor);
}

export function calcularMedia(datos: readonly number[]): number | null {
    if (datos.length === 0) { // Comprobar si el array está vacío
        return null;
    }

    // Comprobar si todos los valores son números válidos
    for (const valor of datos) {
        if (!esNumeroValido(valor)) {
            return null;
        }
    }
    // Calcular la suma de los valores y dividir por la cantidad de elementos
    const suma = datos.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    // Calcular la media dividiendo la suma entre la cantidad de elementos
    return suma / datos.length;
}


export function calcularMediana(datos: readonly number[]): number | null {
    if (datos.length === 0) {
        return null;
    }

    // Ordenar los datos del array de menor a mayor
    const datosOrdenados = [...datos].sort((a, b) => a - b);

    // Calcular el punto medio del array ordenado
    const puntoMedio = Math.floor(datosOrdenados.length / 2);

    // Si la longitud del array es impar, devolver el valor del punto medio
    if (datosOrdenados.length % 2 === 1) {
        return datosOrdenados[puntoMedio] ?? null;
    }

    // Si la longitud del array es par, devolver el promedio de los dos valores del medio
    const valorMedio1 = datosOrdenados[puntoMedio - 1];
    const valorMedio2 = datosOrdenados[puntoMedio];

    // Comprobar si ambos valores del medio son válidos
    if ( valorMedio1 === undefined || valorMedio2 === undefined) {
        return null;
    }
    // Calcular la media de los dos valores del medio
    return (valorMedio1 + valorMedio2) / 2;
}

// Filtrar los valores atípicos respecto a la media
export function filtrarAtipicos(
    datos: readonly number[],
    limite: number,
): number[] {
    // Comprobar si el límite es un número válido y distinto de cero
    if (!Number.isFinite(limite) || limite <= 0) {
        throw new RangeError('El límite debe ser un número válido y distinto de cero.');
    }
    // Comprobar si el array de datos está vacío
    if (datos.length === 0) {
        return [];
    }

    // Calcular la media de los datos
    const media = calcularMedia(datos);
    if (media === null) {
        return [];
    }

    // Filtrar los valores que estén dentro del límite respecto a la media
    return datos.filter((valor) => Math.abs(valor - media) <= limite);
}

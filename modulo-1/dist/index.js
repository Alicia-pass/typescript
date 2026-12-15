import { calcularMedia, calcularMediana, filtrarAtipicos, } from "../src/math-utils.js";
const datos = [10, 11, 12, 13, 14, 15, 16, 27, 30, 100];
const limite = 5;
console.log("Los datos son:", datos);
console.log("La media es:", calcularMedia(datos));
console.log("La mediana es:", calcularMediana(datos));
console.log("Los valores atípicos son:", filtrarAtipicos(datos, limite));
//# sourceMappingURL=index.js.map
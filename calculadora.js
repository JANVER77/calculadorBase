const input = require("prompt-sync")();

import {sumar, restar, multiplicar, dividir} from "./operaciones.js";





let sum = sumar(56, 5);
let resta = restar(7, 5);
let multiplica = multiplicar(3, 6);
let division = dividir(100, 5);


console.log(`La suma de los numeros es ${sum}`);
console.log(`La resta de los numeros fue ${resta}`);
console.log(`La multiplicacion de los dos numeros es ${multiplica}`);
console.log(`La division de los dos numeros es ${division}`);




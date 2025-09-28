//Ejercicio 1: Closure acumulador Crea una función que permita acumular un total numérico cada vez que se llama con un número diferente. 
// (Ejemplo: suma(5), suma(2), suma(6) → el total interno se va acumulando y puedes mostrarlo). 

function crearAcumulador() {
    let total = 0;
    return function (num) {
        total += num;
        console.log(total);
    }
}

let acumulador1 = crearAcumulador();
let acumulador2 = crearAcumulador();

console.log("Acumulador 1:");
console.log(acumulador1(5)); // Muestra 5
console.log(acumulador1(2)); // Muestra 7
console.log(acumulador1(6)); // Muestra 13

console.log("Acumulador 2:");
console.log(acumulador2(3)); // Muestra 3
console.log(acumulador2(4)); // Muestra 7
console.log(acumulador2(5)); // Muestra 12

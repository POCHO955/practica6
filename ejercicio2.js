//Ejercicio 2: Callback de operación 
//Haz una función que reciba dos números y un callback. El callback decide si mostrar la suma, la resta o el producto de los números. 

function operadores(num1, num2, callback){
    return callback(num1, num2);
}

function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

console.log(operadores(5, 3, sumar)); // Muestra 8
console.log(operadores(5, 3, restar)); // Muestra 2
console.log(operadores(5, 3, multiplicar)); // Muestra 15
console.log(operadores(10, 4, (a, b) => a / b)); // Muestra 2.5 (usando una función anónima)
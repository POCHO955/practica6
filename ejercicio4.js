//Ejercicio 4: Recursión de suma 
//Escribe una función recursiva que sume todos los elementos de un arreglo. 

function sumaRecursiva(arr) {
    if (arr.length === 0) {
        return 0;
    }
    return arr[0] + sumaRecursiva(arr.slice(1));
}

const numeros = [1, 9, 8, 7, 6];
console.log(sumaRecursiva(numeros)); // Muestra 31

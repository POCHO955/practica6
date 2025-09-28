//Ejercicio 3: Arrow function para transformar array 
//Declara un array con varios números. 
// Usa arrow function y el método map para crear un nuevo array con esos números elevados al cuadrado

const numeros = [10, 9, 2, 4, 8];
const cuadrados = numeros.map(num => num ** 2);
console.log(cuadrados); // Muestra [100, 81, 4, 16, 64]


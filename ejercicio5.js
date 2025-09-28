//Ejercicio 5: Buscar elemento con arrow y find 
//Declara un array de objetos {nombre, edad}. Usa arrow function y el método find para buscar el primer objeto cuya edad sea mayor a 18. 

const personas = [
    { nombre: "Fernanda", edad: 21 },
    { nombre: "gaby", edad: 17 },
    { nombre: "inmer", edad: 30 }
];

const mayorDeEdad = personas.find(persona => persona.edad > 18);
console.log(mayorDeEdad); 

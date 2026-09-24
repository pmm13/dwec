/* Crea un programa que:
    Genere 10 números aleatorios de 0 a 20. (Utiliza Math)
    Pida al usuario 5 números.
    Al final, compruebe el número de aciertos. Mostrando al usuario:
Número de aciertos 
Los números que ha acertado*/
"use strict";

const prompt = require("prompt-sync")();

let numeros = []; 
let numero_aciertos = 0;
let respuesta = [];
let acertados = [];

// Generamos los números aleatorios y los introducimos en el array "numeros"
for(let i = 0; i < 10; i++){
    numeros.push( Number (Math.floor(Math.random() * 21)));
}

// Pedimos números por teclado y los introducimos en el array "respuesta"
for(let i = 0; i < 5; i++){
    const num = Number(prompt("Introduce un número: "));
    respuesta.push(num);
}

// Comprobamos los números acertados por el usuario
for(let i = 0; i < 5; i++){
    if(numeros.includes(respuesta[i])){
        numero_aciertos ++;
        acertados.push(Number(respuesta[i]));
    }
}

// Mostramos los números acertados y la cantidad de números acertados
console.log("Has acertado: " + numero_aciertos);
console.log("Has acertado los números: " );
for(let i = 0; i < acertados.length; i++){
    console.log(acertados[i]);
}

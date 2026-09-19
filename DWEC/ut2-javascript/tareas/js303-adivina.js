/* Crea un programa que:
    Genere 10 números aleatorios de 0 a 20. (Utiliza Math)
    Pida al usuario 5 números.
    Al final, compruebe el número de aciertos. Mostrando al usuario:
Número de aciertos */
"use strict";

const prompt = require("prompt-sync")();

let numeros = []; 
let numero_aciertos = 0;
let respuesta = [];
for(let i = 0; i < 10; i++){
    numeros.push( Number (Math.floor(Math.random() * 21)));
}
    
/* for(let i = 0; i < 10; i++){
    console.log(i + ": " + numeros[i]);
} */

for(let i = 0; i < 5; i++){
    const num = Number(prompt("Introduce un número: "));
    respuesta.push(num);
}

for(let i = 0; i < 5; i++){
    //console.log(respuesta[i]);
    if(numeros.includes(respuesta[i])){
        numero_aciertos ++;
    }
}

console.log("Has acertado: " + numero_aciertos);

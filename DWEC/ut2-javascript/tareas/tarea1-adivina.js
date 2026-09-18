"use strict";

const prompt = require("prompt-sync")();

const INTENTOS = 3;
const VALOR_MAXIMO = 101;

let num_adivinar = Number(Math.floor (Math.random() * (VALOR_MAXIMO + 1)));


let encontrado = false;

for(let i = 0; i < INTENTOS & !encontrado; i++){
    
    const num_introducido = Number (prompt('Introduce un número: '));
    if(num_introducido == num_adivinar){
        console.log("¡Enhorabuena, has encontrado el número!");
        encontrado = true;
    }
    else if(num_introducido > num_adivinar){
        console.log("No encontrado, el número introducido es MAYOR");
    }
    else if(num_introducido < num_adivinar){
        console.log("No encontrado, el número introducido es MENOR");
    }
}

if (!encontrado){
    console.log("Has fallado todos los intentos");
}



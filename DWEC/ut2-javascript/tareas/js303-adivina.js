/* Crea un programa que:

    Genere 10 números aleatorios de 0 a 20. (Utiliza Math)
    Pida al usuario 5 números.
    Al final, compruebe el número de aciertos. Mostrando al usuario:
Número de aciertos */
const prompt = require("prompt-sync");

let numeros = []; 
let numero_aciertos;
let respuesta ;
for(let i = 0; i < 10; i++){
    numeros.push(Math.random() * 21);
}
/*
1. Array con 10 números aleartorios entre uno y 100
2. Muestra los 10 números 
3. Recorriendo el array una sola vez. Muestra el mayor, 
el mayor y la media.
*/


"user strict";

let array = [];

for(let i = 0; i < 10; i++){
    array[i] = Math.floor(Math.random() * 101);
}

for(let i = 0; i < 10; i++){
    console.log(array[i]);
}

let menor = 9999;
let mayor = 0;
let media = 0;
let contador = 0;
let media2 = 0;

for(let i = 0; i < 10; i++){
    if (array[i] < menor){
        menor = array[i];
    }
    if (array[i] > mayor){
        mayor = array[i];
    }
    media = (media + array[i]) / 2;
    contador += array[i];
}

    media2 = contador/array.length;

console.log("El menor es: " + menor);
console.log("El mayor es: " + mayor);
console.log("La media es: " + media);
console.log("La media2 es: " + media2);
/* Crea un programa que pida al usuario los nombres de elementos a añadir a la lista de la compra. 
   El programa los va a ir añadiendo hasta recibir una cadena vacía. Debe además:

   En caso de que el elemento suministrado exista, deberá indicarlo. Sino, mostrará un mensaje indicando que se ha añadido.
   Cuando se finalice la introducción (cadena vacía). Mostrará los artículos en la lista en orden alfabético.
 */
    "use strict";
    const prompt = require("prompt-sync")();

    let cadena_llena = true;  

    let lista = [];

    do {
        let elemento = String (prompt("Introduce un objeto a la lista: "));   
        
        if (elemento == ""){
            console.log("-------");
            cadena_llena = false;
        }
        else if (lista.includes(elemento)){
            console.log("El elemento ya se encuentra en la lista");
        }
        else{
            console.log("El elemento se ha añadido a la lista");
            lista.push(elemento);
        }

    } while(cadena_llena);

lista.sort();
const iterator = lista.values();

console.log("Objetos de la lista");
for (const i of iterator) {
  console.log(i);
}
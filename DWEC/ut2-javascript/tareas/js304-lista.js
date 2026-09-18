/* Crea un programa que pida al usuario los nombres de elementos a añadir a la lista de la compra. 
   El programa los va a ir añadiendo hasta recibir una cadena vacía. Debe además:

   En caso de que el elemento suministrado exista, Deberá indicarlo. Sino, mostrará un mensaje indicando que se ha añadido.
   Cuando se finalice la introducción (cadena vacía). Mostrará los artículos en la lista en orden alfabético.
 */
    "use strict";
    const prompt = require("prompt-sync")();

    let cadena_llena = true;  

    let lista = new Set();

    do {
        let elemento = String (prompt("Introduce un objeto a la lista: "));   
        
        if (elemento == ""){
            cadena_llena = false;
        }
        else if (lista.has(elemento)){
            console.log("El elemento ya se encuentra en la lista");
        }
        else{
            lista.add(elemento);
        }

    } while(cadena_llena);

const iterator = lista.values();

for (const i of iterator) {
  console.log(i);
}
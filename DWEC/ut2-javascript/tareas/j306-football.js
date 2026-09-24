/* Vamos a crear un programa que permita gestionar las alineaciones de un equipo de fútbol. Para ello, vamos a tener dos partes:

   - Primera. Donde se va a introducir la configuración del equipo. 
   Se van a pedir los pares número y nombre de los jugadores del equipo hasta introducir una cadena vacía.
   
   - Segunda. Donde se va a poder consultar. Se va a pedir que se introduzca el número y se va a mostrar el jugador que lo tiene.
   Esto se va a hacer hasta que se introduzca un cero.
 */

"use strict";

const prompt = require("prompt-sync")();


let dorsal = 0;
let nombre = "";
let cadena_llena = true;

const equipo = new Map();

// Pedimos el número y el nombre de un jugador por teclado y lo añadimos a un mapa
// Hasta que se introduzca una cadena vacía
do {     

    dorsal = Number (prompt("Introduce el dorsal del jugador: "));
    nombre = String (prompt("Introduce el nombre del jugador: "));   

    if (nombre == ""){
        cadena_llena = false;
    }
    
    else{
        equipo.set(dorsal, nombre);
    }
} while(cadena_llena);
        

cadena_llena = true;

// Pedmos por teclado un número por teclado y mostramos su número y nombre si existe
do{
    dorsal = Number (prompt("Introduce el dorsal del jugador a buscar: "));
    equipo.has(dorsal);
    if (dorsal == 0){
        cadena = false;
    }
    else{
       let jugador = String (equipo.get(dorsal));
       console.log(`El jugador de dorsal ${dorsal} y de nombre ${jugador}` );
    }
} while(cadena_llena);
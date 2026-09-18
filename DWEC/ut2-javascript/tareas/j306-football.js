/* Vamos a crear un programa que permita gestionar las alineaciones de un equipo de fútbol. Para ello, vamos a tener dos partes:

   Primera. Donde se va a introducir la configuración del equipo. 
   Se van a pedir los pares número, nombre de los jugadores del equipo hasta introducir una cadena vacía.
   
   Segunda. Donde se va a poder consultar. Se va a pedir que se introduzca el número y se va a mostrar el jugador que lo tiene.
   Esto se va a hacer hasta que se introduzca un cero.
 */

"use strict";

const prompt = require("prompt-sync")();

// Primera parte del ejercicio
let dorsal = 0;
let nombre = "";
let cadena_llena = true;

const equipo = new Map();

do {    
    nombre = String (prompt("Introduce el nombre del jugador: "));
    dorsal = Number (prompt("Introduce el dorsal del jugador: "));

    if (nombre == ""){
        cadena_llena = false;
    }
    else{
        equipo.set(dorsal, nombre);
    }
} while(cadena_llena);

let cadena = true;
do{
    
    dorsal = String (prompt("Introduce el nombre del jugadora buscar: "));
    equipo.has(dorsal);

    if (nombre == ""){
        cadena = false;
    }
    else{
        // mostrar el jugador
    }
} while(cadena);
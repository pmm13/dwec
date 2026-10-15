"use strict";
// ----------------------------------------
// Variables
// ----------------------------------------
let acumulador = 0;


// ----------------------------------------
// Inicialización
// ----------------------------------------
window.addEventListener("load", () => {
    const numeros = document.querySelectorAll(".gris");
    const numero0 = document.querySelector(".span-2");
    
    // Números es una lista de los numeros desde 9 a 1
    numeros.forEach(element => {
        element.addEventListener("click", mostrar);
    });
    
    // Numero 0
    numero0.addEventListener("click", mostrar);

    const operadores = document.querySelectorAll(".naranja");
    
    // operadores extras
    const extras = document.querySelectorAll(".negro"); 

    operadores.forEach(element => {
        element.addEventListener("click", mostrar);
    });

    extras.forEach(element => {
        element.addEventListener("click", mostrar);
    });
});

// ----------------------------------------
// Gestor de Eventos
// ----------------------------------------

function mostrar (evento){
    const event = evento.target;
    let op1 = 0;

    const pantalla = document.getElementById("input");
    
    // Para añadir al acumulador = acumulador * 10 + event.target
}


// ----------------------------------------
// Funciones
// ----------------------------------------




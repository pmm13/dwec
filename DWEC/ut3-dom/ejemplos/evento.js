"use strict";

// --------------------------------------------------
// Inicialización
// --------------------------------------------------
window.addEventListener('load', () =>{
    const bSaludar1 = document.querySelector("#bSaludar1"); // Cuidado con los selectores
    bSaludar1.addEventListener("click", saluda);
});       

// --------------------------------------------------
// Gestores de eventos
// --------------------------------------------------
function saluda(evento) {
    const boton = evento.target; // Devuelve el boton sobre el que se ha hecho click
    const operacion = boton.getAttribute("operacion"); //getAttribute para atributos nuevos
    console.log(operacion);

    const acumulador = document.getElementById("acumulador");
    acumulador.value = "hola";
    
    
    const texto = document.getElementById("texto");
    texto.innerText = "hola";
}
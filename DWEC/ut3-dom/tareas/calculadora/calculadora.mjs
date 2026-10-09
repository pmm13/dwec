"use strict";
// ----------------------------------------
// Inicialización
// ----------------------------------------
window.addEventListener("load", () => {
    const numeros = document.querySelectorAll(".gris");
    const numero0 = document.querySelector(".span-2");
    // Números es una lista de los numeros desde 9 a 1
    numeros[0].addEventListener("click", mostrar);
    numeros[1].addEventListener("click", mostrar);
    numeros[2].addEventListener("click", mostrar);
    
    numeros[3].addEventListener("click", mostrar);
    numeros[4].addEventListener("click", mostrar);
    numeros[5].addEventListener("click", mostrar);
    
    numeros[6].addEventListener("click", mostrar);
    numeros[7].addEventListener("click", mostrar);
    numeros[8].addEventListener("click", mostrar);

    numero0.addEventListener("click", mostrar);

});

// ----------------------------------------
// Funciones
// ----------------------------------------

function mostrar (evento){
    const event = evento.target;

    const pantalla = document.getElementById("input");
    pantalla.value = event.innerText;

    console.log(event.innerText);

}



// ----------------------------------------
// Gestor de Eventos
// ----------------------------------------


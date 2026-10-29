// ----------------------------------------
// Variables de la calculadora
// ----------------------------------------
const acumulador = 0;
const operacionActual = "";
const teclasObj = $("button"); // Devuelve como objeto

// ----------------------------------------
// Inicialización
// ----------------------------------------
$(document).ready(function() {
    // $("button").on("click", onPulsado);
    // teclas.forEach(element => {
    //     console.log(element.val);
    // });
    // for (let i = 3; i < teclas.length; i++){
    //     //$(teclas[i]).on("click", onPulsado);
    //     console.log((teclas[i]));    
    // }
});

// ----------------------------------------
// Gestor de Eventos
// ----------------------------------------
function onPulsado(evento){
    const event = $(evento);

    const pantalla = $("input");

    pantalla = event.val();
    console.log(pantalla.val());
}
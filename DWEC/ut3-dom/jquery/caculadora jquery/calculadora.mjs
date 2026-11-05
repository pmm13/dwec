// ----------------------------------------
// Variables de la calculadora
// ----------------------------------------
const acumulador = 0;
const operacionActual = "";
const teclas = $("button"); // Devuelve como objeto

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
    // $("button").each(element => {
    //     $(element).on("click", onPulsado);
    // });
    teclas.click(function(){
        $("button").click(onPulsado);
    });
});

// ----------------------------------------
// Gestor de Eventos
// ----------------------------------------
/**
 * Al hacer click en el boton se muestra el boton en la pantalla
 * @param {*} evento 
 */

function onPulsado(evento){   


/* 
    const pantalla = $("input");

    pantalla = event.val();
    console.log(pantalla.val()); */
}
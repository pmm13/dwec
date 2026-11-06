// ----------------------------------------
// Variables de la calculadora
// ----------------------------------------
const acumulador = 0;
const operacionActual = "";
const pantalla = 0;

// ----------------------------------------
// Inicialización
// ----------------------------------------
$(document).ready(function() {
    
    $("button:gt(2)").on("click", onPulsado);
    // const teclas = $("button"); // Devuelve como objeto
    // for (let i = 3; i < teclas.length; i++){
    //     $(teclas[i]).on("click", onPulsado);
    //     // console.log((teclas[i]));    
    // }
    // $("button").each(index, element => {
    //     $(element).on("click", onPulsado);
    // });
    // elementos.addEventListener("click",onPulsado);
    
});

// ----------------------------------------
// Gestor de Eventos
// ----------------------------------------
/**
 * Al hacer click en el boton se muestra el boton en la pantalla
 * @param {*} evento 
 */

export function onPulsado(){   
    //console.log(evento.target.textContent);
    let tecla = $(this).text();    
    let pantalla = $("input").text();
    pantalla = tecla;
   /*  const pantalla = $("input").text;

    pantalla = evento.text;
    console.log(pantalla.text); */
}
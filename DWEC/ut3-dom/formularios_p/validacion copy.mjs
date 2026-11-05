// -----------------------------------------------------------------------------
// Modulo validaciones.js 
//
// Permite realizar validaciones de formularios.
// 
// Funcionalidades que tenemos que implementar
// - Inicializacion de la carga
// - Cómo va el desarrolador que usa la biblioteca a asignar las validaciones a los campos
// - Cómo damos retroalimentación al usuario
// - En qué momentos permitimos realizar las validaciones. 
// Ej al abandonar un campo, al escribir, al enviar el form
// -----------------------------------------------------------------------------

import * as validacion_campos from "./validacion_campos.mjs";



// -----------------------------------------------------------------------------
// Elementos nodos
// -----------------------------------------------------------------------------
const DOC = {
    formulario: document.getelemetbyname("form")[0],
    nombre: document.getElementById("nombre"),
    apellido: document.getElementById("apellido"),
    email: document.getElementById("email"),
    telefono: document.getElementById("telefono"),
    mensaje: document.getElementById("mensaje"),
};
// -----------------------------------------------------------------------------
// Inicialización
// -----------------------------------------------------------------------------

window.addEventListener("load", () => {
    DOC.formulario.addEventListener("imput", onCampoInput);
    DOC.formulario.addEventListener("submit", onFormularioSubmit);
});


function onFormularioSubmit(evento) {
    evento.target.preventDefault();
};

function onCampoInput(evento) {
    const campo = evento.target;
    validarCampo(campo);
};
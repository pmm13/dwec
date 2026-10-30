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
//    Ej al abandonar un campo, al escribir, al enviar el form
// -----------------------------------------------------------------------------

import * as validacion_campos from "./validacion_campos.mjs";
export { validacion_campos,
        incializarFormulario,
        getDocumentElement
};


// -----------------------------------------------------------------------------
// Elementos nodos
// -----------------------------------------------------------------------------
// const DOC = {
//     formulario: document.getelemetbyname("form")[0],
//     nombre: document.getElementById("nombre"),
//     apellido: document.getElementById("apellido"),
//     email: document.getElementById("email"),
//     telefono: document.getElementById("telefono"),
//     mensaje: document.getElementById("mensaje"),
// };
// -----------------------------------------------------------------------------
// Variables
// -----------------------------------------------------------------------------
let formulario = null;
let validaciones = null;

// -----------------------------------------------------------------------------
// Inicialización
// -----------------------------------------------------------------------------
/**
 * 
 * @param {*} form Elemento form del dom que se quiere validar 
 * @param {*} val Validaciones a aplicar
 */
function incializarFormulario(form, val){
    formulario = form;
    validaciones = val;
    validarDeficinicionFormulario(val);
    inicializarEventos();
    
}
// -----------------------------------------------------------------------------
// Gestor del formulario
// -----------------------------------------------------------------------------
function validarDeficinicionFormulario(definicionFormulario){
    for (const nombreCampo in definicionFormulario){
        const definicionCampo = definicionFormulario[nombreCampo];

        validarDefinicionCampo(nombreCampo, definicionCampo);
    }
}

function validarDefinicionCampo(nombreCampo, definicionCampo){
    definicionCampo.elem = getDocumentElement(nombreCampo);
}

function getDocumentElement(name){
    const element = document.querySelector(`[name=${name}]`);
    if(!element){
        throw "Elemento no existe en el documento"
    }
    return element;
}



// -----------------------------------------------------------------------------
// Gestor de eventos
// -----------------------------------------------------------------------------
function inicializarEventos(){
        formulario.addEventListener("input", onCampoInput);
        formulario.addEventListener("submit", onFormularioSubmit);
}

function onCampoInput(evento) {
    const campo = evento.target;
    // Obtengo la validacion del atributo del elemento en el formulario
    const definicionCampo = validaciones[campo.name];

    // Valido si el campo es correcto
    if(definicionCampo){
        definicionCampo.error(
            campo,
            validarCampo(definicionCampo));
    }


};

function onFormularioSubmit(evento) {
    evento.preventDefault();
    if(!validarFormulario()){
        evento.preventDefault();
    }
        
};


// -----------------------------------------------------------------------------
// Gestión de errores
// -----------------------------------------------------------------------------
export function error(elemento, valido){
    if (!valido){
        elemento.style.backgroundColor = 'red';
    }
    else{
        elemento.style.backgroundColor = 'white';
    }
    
    return valido;
}

// -----------------------------------------------------------------------------
// Validacion
// -----------------------------------------------------------------------------

function validarCampo(definicionCampo){
    // Recoge la lista de validaciones del campo en formulario de ahí sinc
    let valido = true;
    
    const valor = definicionCampo.elem.value;
    for(let i = 0; i < definicionCampo.sinc.length; i++){

        // Obtiene la validación
        const validacion = definicionCampo.sinc[i];
        
        // Valida el campo utilizando la función
        valido = validacion(valor);
    }
    return valido;
}

function validarFormulario(){
    
    let valido = true;
    
    if(Object.keys(validaciones).length == 0 ){
        return false;
    }
    
    // Aplica todas las validaciones a los campos
    for(const nombreCampo in validaciones){

        const definicionCampo = validaciones[nombreCampo];
        valido |= definicionCampo.error(
            definicionCampo.elem,
            validarCampo(definicionCampo));
    }
    return false;
}
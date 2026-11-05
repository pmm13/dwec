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
let elem_formulario = null;
let definicionFormulario = null;
let elem_ayuda = null;

// -----------------------------------------------------------------------------
// Inicialización
// -----------------------------------------------------------------------------
/**
 * 
 * @param {*} form Elemento form del dom que se quiere validar 
 * @param {*} val Validaciones a aplicar
 * * @param {*} tooltip elemento del formulario para mostrr la ayuda contextual
 */
function incializarFormulario(form, val, ayuda = null){
    elem_formulario = form;
    definicionFormulario = val;
    elem_ayuda = ayuda;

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

    definicionCampo.elem_error = document.getElementById(nombreCampo+"-error");

    // Asigna el gestor de errores por defecto 
    if(!definicionCampo.error){
        definicionCampo.error = error;
    }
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
        elem_formulario.addEventListener("input", onCampoInput);
        elem_formulario.addEventListener("submit", onFormularioSubmit);
        
        if(elem_ayuda){
            elem_formulario.addEventListener("focusin", onCampoFocusIn);
            elem_formulario.addEventListener("focusout", onCampoFocusOut);
        }
}

function onCampoInput(evento) {
    const campo = evento.target;
    // Obtengo la validacion del atributo del elemento en el formulario
    const definicionCampo = definicionFormulario[campo.name];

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
        
}
/**
 * Al salir de un campo
 * @param {*} evento 
 */
function onCampoFocusOut(evento){
    elem_ayuda.innerText = "";
}

function onCampoFocusIn(evento){
    const campo = evento.target;

    const definicionCampo = definicionFormulario[campo.name];

    if(definicionCampo.ayuda){
        elem_ayuda.innerText = definicionCampo.ayuda;
    }
}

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
    let mensajeError = null;
    
    const valor = definicionCampo.elem.value;
    for(let i = 0; i < definicionCampo.sinc.length; i++){

        // Obtiene la validación
        const validacion = definicionCampo.sinc[i];
        
        // Valida el campo utilizando la función
        valido = validacion(valor);

        // Si el campo no es válido
        if(!valido){
            mensajeError = validacion.mensajeError; // Atributo declarado en validacion campos
        }
    }

    if(mensajeError){
        mostrarError(definicionCampo, mensajeError);
    }
    else{
        limpiarError(definicionCampo);
    }

    return valido;
}

function validarFormulario(){
    
    let valido = true;
    
    if(Object.keys(definicionFormulario).length == 0 ){
        return false;
    }
    
    // Aplica todas las validaciones a los campos
    for(const nombreCampo in definicionFormulario){

        const definicionCampo = definicionFormulario[nombreCampo];
        valido |= definicionCampo.error(
            definicionCampo.elem,
            validarCampo(definicionCampo));
    }
    return false;
}
/**
 * Muestra el error del 
 * @param {*} definicionCampo 
 * @param {*} valor 
 * @param {*} mensajeError 
 */
function mostrarError(definicionCampo, valor, mensajeError){
    mensajeError += valor;     

    if(definicionCampo.elem_error){
        definicionCampo.elem_error.innerText = mensajeError;
    }

}

/**
 * Limpiamos el campo error
 * @param {*} definicionCampo 
 */
function limpiarError(definicionCampo){
    if(definicionCampo.elem_error){
        definicionCampo.elem_error.innerText = "";
    }
}
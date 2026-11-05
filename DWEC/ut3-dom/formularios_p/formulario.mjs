
// -----------------------------------------------------------------------------
// Dependencias
// -----------------------------------------------------------------------------
import * as V from "./validacion.mjs";


// -----------------------------------------------------------------------------
// Referencias al dom
// -----------------------------------------------------------------------------
const ELEM_FORMULARIO = document.getElementById("formulario");
const ELE_AYUDA = document.getElementById("ayuda");



// -----------------------------------------------------------------------------
// Inicialización
// -----------------------------------------------------------------------------
window.addEventListener("load", () =>{
    V.incializarFormulario(
        // formulario en validacion.mjs
        ELEM_FORMULARIO,
        // Validaciones en validacion.mjs
        {
            nombre:{
                // Lista de funciones
                sinc: [
                    V.validacion_campos.val_nombre,
                    V.validacion_campos.val_email
                    // Reto, validacion que recibe la longitud maxima como argumento
                ],
                async: [],
                tooltip: "Introduce un nombre mayor de 4 dígitos"
                //error: V.error // código para realizar la validacion
            },
            email:{
                sinc: [
                    V.validacion_campos.val_email
                ],
                async: [],
                tooltip: "Introduce una dirección de correo"
                //error: V.error
            },
        },
        ELE_AYUDA
    );
});
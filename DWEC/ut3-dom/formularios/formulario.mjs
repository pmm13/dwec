
// -----------------------------------------------------------------------------
// Dependencias
// -----------------------------------------------------------------------------
import * as V from "./validacion.mjs";


// -----------------------------------------------------------------------------
// Referencias al dom
// -----------------------------------------------------------------------------
const formulario = document.getElementById("formulario");


// -----------------------------------------------------------------------------
// Inicialización
// -----------------------------------------------------------------------------
window.addEventListener("load", () =>{
    V.incializarFormulario(
        // formulario en validacion.mjs
        formulario,
        // Validaciones en validacion.mjs
        {
            nombre:{
                elem: document.getElementById("nombre"),
                sinc: [
                    V.validacion_campos.val_email, 
                    V.validacion_campos.val_nombre
                ],
                async: [],
                error: V.error // código para realizar la validacion
            },
            email:{
                elem: document.getElementById("email"),
                sinc: [
                    V.validacion_campos.val_email
                ],
                async: [],
                error: V.error
            },
        }
    );
});
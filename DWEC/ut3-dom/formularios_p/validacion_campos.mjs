//----------------------------------------------------------
// Mensajes de error
//----------------------------------------------------------

// Mediante atributos de funciones
val_nombre.mensajeError = "El nombre no es válido";
val_email.mensajeError = "El email no es válido";

//----------------------------------------------------------
// Validaciones
//----------------------------------------------------------

// Nombre
export function val_nombre(campo){
    let flag = true;
    if (campo.length < 4){
        flag = false;
    }
    return flag
}

export function val_email(campo){
    let flag = true;
    if (flag){

    }
}






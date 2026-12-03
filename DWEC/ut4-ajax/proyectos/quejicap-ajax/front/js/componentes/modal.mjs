
export {mensaje, preguntar}

// ---------------------------------------------------------------------
// INICIALIZACIÓN
// ---------------------------------------------------------------------

$(() => {
    $("body").append(
        $("<div>").load(
            URL_COMPONENTE_PLANTILLA("modal"),
        )
    );
});

/**
 * Muestra un diálogo modal con el texto pasado como argumento mensaje 
 * 
 * @param {*} texto
 */
function mensaje (texto){
    // Asigna el mensaje de texto a la ventana modal 
    $("#modalMensaje .dialog-body p").text(texto);

    // Muestra la ventana modal
    //$("#modalPregunta").modal("show");
    document.querySelector("#modalMensaje")?.showModal();
}
/**
 * Muestra un diálogo modal y solicita confimación al usuario
 */
function preguntar(texto, onSi){
    // Asigna el mensaje de texto
    $("#modalPregunta .dialog-body p").text(texto);

    // Configuramos el botón aceptar
    $("modalPregunta .dialog-footer > nth-child(2)").on("click",() =>{

        // Función al hacer click en aceptar
        onSi();

        // Desactivamos el gestor del boton
        $("modalPregunta .dialog-footer > nth-child(2)").off("click");

        // Ocultar el modal
        document.querySelector("#modalPregunta")?.hideModal();
    });

    // Muestra la ventana modal
    document.querySelector("#modalPregunta")?.showModal();

}


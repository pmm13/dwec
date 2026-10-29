import * as validacion_campos from "./validacion_campos.mjs";
const DOC = {
    formulario: document.getelemetbyname("form")[0],
    nombre: document.getElementById("nombre"),
    apellido: document.getElementById("apellido"),
    email: document.getElementById("email"),
    telefono: document.getElementById("telefono"),
    mensaje: document.getElementById("mensaje"),
};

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
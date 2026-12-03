"user strict";

// ---------------------------------------------------------------------
// CONSTANTES ASOCIADAS AL GUI
// ---------------------------------------------------------------------


const APP_ROOT = "/";

const PAGINAS_ROOT= "paginas";
const SERVICIOS_ROOT = "js/servicios";
const COMPONENTES_ROOT = "js/componentes";

// ---------------------------------------------------------------------
// CONSTANTES ASOCIADAS AL BACKEND
// ---------------------------------------------------------------------

const LOGIN_RECURSO = `${URL_BACKEND}/login`;

// ---------------------------------------------------------------------
// FUNCIONES PARA CALCULAR LOS NOMBRES DE LOS RECURSOS
// ---------------------------------------------------------------------

function URL_PAGINA(nombre){
    return `${PAGINAS_ROOT}/${nombre}.html`;
}

function URL_COMPONENTE_JS(nombre){
    return `${COMPONENTES_ROOT}/${nombre}.mjs`;
}

function URL_COMPONENTE_PLANTILLA(nombre){
    return `${COMPONENTES_ROOT}/${nombre}.html`;
}

// Carga el html según el nombre introducido. 
function appCargar(nombre = "/"){
    if(nombre == "/"){
        $('#workspace').empty();
    }
    else{
        $('#workspace').load(URL_PAGINA(nombre));
    }
}
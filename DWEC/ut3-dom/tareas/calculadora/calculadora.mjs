// ----------------------------------------
// Variables de la calculadora
// ----------------------------------------
let acumulador = 0;
let operacionActual = "";
let teclas = document.querySelectorAll("button");

// ----------------------------------------
// Inicialización
// ----------------------------------------
window.addEventListener("load", () => {
    teclas.forEach(element => {
        element.addEventListener("click", onPulsado);
    });

});

// ----------------------------------------
// Gestor de Eventos
// ----------------------------------------

function onPulsado (evento){
    const event = evento.target.innerText;

    const pantalla = document.getElementById("input");
    
    if(!("ACS+-/x=%,").includes(event)){ // Se puede usar expresiones regulares
        pantalla.value += Number(event);
    }
    // Operaciones de minimo dos operadores
    else if (event == "+" && !operacionActual){
        acumulador = Number(pantalla.value);
        pantalla.value = 0;
        operacionActual = event;
    }
    else if (event == "-" && !operacionActual){
        acumulador = Number(pantalla.value);
        pantalla.value = 0;
        operacionActual = event;
    }
    else if (event == "x" && !operacionActual){
        acumulador = Number(pantalla.value);
        pantalla.value = 0;
        operacionActual = event;
    }
    else if (event == "/" && !operacionActual){
        acumulador = Number(pantalla.value);
        pantalla.value = 0;
        operacionActual = event;
    }
    else if (event == "%" && !operacionActual){
        acumulador = Number(pantalla.value);
        pantalla.value = 0;
        operacionActual = event;
    }

    // Operaciones de un solo operador
    else if (event == "AC" && !operacionActual){
        acumulador = 0;
        pantalla.value = acumulador;
    }
    else if (event == "S" && !operacionActual){
        acumulador = Number(pantalla.value);
        acumulador *= -1;
        pantalla.value = acumulador;
    }
    else if (event == "," && !operacionActual){
        acumulador = pantalla.value +  "." ;
        pantalla.value = acumulador;
    }

    else if(event == "="){
        switch(operacionActual){
            case "+":
                acumulador += Number(pantalla.value);
                pantalla.value = acumulador;
                operacionActual = null;
                break;   
            case "-":
                acumulador -= Number(pantalla.value);
                pantalla.value = acumulador;
                operacionActual = null;
                break;   
            case "x":
                acumulador *= Number(pantalla.value);
                pantalla.value = acumulador;
                operacionActual = null;
                break;
            case "/":
                acumulador /= Number(pantalla.value);
                pantalla.value = acumulador;
                operacionActual = null;
                break;
            case "%":
                acumulador %= Number(pantalla.value);
                pantalla.value = acumulador;
                operacionActual = null;
                break;
        }    
    }
}


// ----------------------------------------
// Funciones
// ----------------------------------------




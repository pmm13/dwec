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
        pantalla.value += event;
    }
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
    else if (event == "/" && !operacionActual){
        acumulador = Number(pantalla.value);
        pantalla.value = 0;
        operacionActual = event;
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

        }    
    }
        
        /*
            case "AC":
                acumulador = 0;
                pantalla.value = acumulador; 
                break;
            case "S":
                acumulador *= -1;
                pantalla.value = acumulador; 
                break;   
            /* case ",":
                acumulador += ".";
                acumulador = parseFloat(acumulador);
                pantalla.value = acumulador;
                break;    
            case "+":
                acumulador = Number(pantalla.value);
                pantalla.value = 0;
                operacionActual = event;
                break;      
        } */
}


// ----------------------------------------
// Funciones
// ----------------------------------------




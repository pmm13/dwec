/* 
    En este y los siguientes ejercicios, vamos a implementar una calculadora utilizando diferentes formas de utilizar las funciones.
    De ese modo, la lógica será la misma y únicamente tendréis que cambiar la forma de trabajar.
    La calculadora tendrá las siguientes características:

    El menú principal debe ser una función.
    Tendra una pantalla o acumulador. El valor inicial será 0.
    Implementará los siguientes operadores con 2 operandos. (pantalla más uno solicitado)
        +,-,*,/,%
        factorial
        x elevado a y
    Implementará los siguientes operadores con 1 operando. (pantalla)
    El resultado de las operaciones se almacenará en el acumulador o pantalla.
    Tendrá una memoria que permitirá almacenar el contenido de la pantalla. El operador será M
    Tendrá una operación que permitirá cargar el valor en memoria en la pantalla. R
    Tendrá una operación para poner a 0 tanto la pantalla como la memoria.

    Será necesario también que exista un programa de prueba que realize al menos una vez cada una de las operaciones. 
*/
"use strict";
const prompt = require('prompt-sync')();

    menu();

function menu (){
    let operador = "";
    let pantalla = 0; 
    let memoria = 0; 
    console.log(pantalla);

    do{
        let op1 = Number(prompt(""));
        operador = prompt();
        console.log("operador: " + operador);
        if (operador.includes("+ - * ^ / %")){
            console.log("Entra dos operandos");
            let op2 = Number(prompt(""));
            pantalla = operacionDosOperando(op1, op2, operador);
            console.log(pantalla);
        }
        else if (operador.includes("! M C") ){
            console.log("Entra en !RC");
            pantalla = operacionDosOperando(op1, operador);
        }
         
        else if (operador.includes("R")){
            console.log("Entra en r");
            pantalla = memoria;
        }
        else{
            console.log("Entra en el else");
        }

    }while(operador != "");
}

function operacionOperando(operando, operador){
    let resultado = 0;
    switch(operador){    
        case '!':
            resultado =  Math.factorial(operando);
            break;
        case 'M':
            resultado = operando;
            break;
        // Borra la pantalla
        case 'C':
            resultado = 0;
            break;
    }        
    return resultado;
}

function operacionDosOperando(operando1, operando2, operador){
    let resultado = 0;
    switch(operador){
        case '+':
            resultado =  operando1 + operando2;
            break;
        case '-':
            resultado =  operando1 - operando2;
            break;
        case '*':
            resultado =  operando1 * operando2;
            break;
        case '/':
            resultado =  operando1 / operando2;
            break;
        case '%': // Es porcentaje, no módulo
            resultado =  operando1 * operando2 / 100;
            break;
        case '^':
            resultado =  operando1 ** operando2;
            break;
    }
    return operacion;
}


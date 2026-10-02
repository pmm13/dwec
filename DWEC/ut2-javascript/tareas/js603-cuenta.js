/* 
 Crea una clase llamada Cuenta que tendrá los siguientes atributos: titular y cantidad (puede tener decimales).
 El titular será obligatorio y la cantidad es opcional. Crea dos constructores que cumpla lo anterior.

Crea sus métodos get, set y toString.

Tendrá dos métodos especiales:

    # ingresar: se ingresa una cantidad a la cuenta, si la cantidad introducida es negativa, no se hará nada.
    # retirar: se retira una cantidad a la cuenta, si restando la cantidad actual a la que nos pasan es negativa,
    la cantidad de la cuenta pasa a ser 0.
    # Será imposible dejarla con un importe negativo.
    # Tendrá un constructor para indicar el titular y el saldo inicial. 

 Además en el script haz una prueba que

- cree una cuenta con cantidad 100

- ingrese 10

- retire 50

- ingrese 15

- retirar 100

Después de cada operación debe mostrar el saldo actual de la cuenta   
*/
"use strict";
class Cuenta{
    
    constructor(titular, cantidad = 0){
        this.titular = titular;
        this.cantidad = cantidad;
    }

     get gtitular (){
        return this.titular;
    }

    get gcantidad(){
        return this.cantidad;
    }

    set stitular (_titular){
        this._titular = _titular;
    }
    
    set scantidad(_cantidad){
        this._cantidad = _cantidad;
    } 

    ingresar(dinero){
        if(dinero > 0){
            this.cantidad += dinero;
        }
    }

    retirar (dinero){
        this.cantidad = this.cantidad - dinero;
        if (this.cantidad < 0){
            this.cantidad = 0;
        }
    }

    toString (){
        console.log("Titular: " + this.titular + " Cantidad: " + this.cantidad);
    }
}

// Cremos la cuenta y asignamos los valores
let cuenta = new Cuenta("pablo", 100);
cuenta.toString();

// Ingresamos y mostramos
cuenta.ingresar(10);
cuenta.toString();

// Retiramos y mostramos
cuenta.retirar(50);
cuenta.toString();

// Ingresamos y mostramos
cuenta.ingresar(15);
cuenta.toString();

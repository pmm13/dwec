import Cuenta from "./cuenta.mjs";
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
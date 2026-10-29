"user strict";
let par = 0;
for (let index = 0; index < 10; index++) {
    if(index % 2 == 0){
        console.log("Es par");
        par ++;
    }
    else{
        console.log("Es impar");
    }
    switch(index){
        case 1:
            console.log("Número especial");
            break;
        case 5:
            console.log("Número especial");
            break;
        case 10:
            console.log("Número especial");
            break;
        default:
            console.log("No es un numero especial");
            break;    
    }
}

console.log("El total de pares es : " + par);
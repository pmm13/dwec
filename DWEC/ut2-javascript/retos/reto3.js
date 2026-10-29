"user strict";
const frutas = ['manzana','platano', 'manzana', 'platano', 'pera'];
const frutasSet = new Set(frutas);
const frutasmap = new Map();

frutasSet.forEach(function(element) {
    console.log("Fruta: " + element);
})

frutasmap.set("manzanas", 3);
frutasmap.set("platanos", 2);
frutasmap.set("peras", 3);

console.log("Hay " + frutasmap.get("manzanas") + " manzanas");
console.log("Hay " + frutasmap.get("platanos") + " platanos");
console.log("Hay " + frutasmap.get("peras") + " peras");
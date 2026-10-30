# Estructura

## Arrays
Permite almacenar una colección de datos a los que permite acceder de forma aleatoria.

### Métodos

| Método | Descripción | Entrada | Salida |
| ------ | ----------- | ----------- | ----------- |
| let array = [ valor 1, valor 2, ... ]  | Cómo se crea un array | -- | -- |
| push | Añadir un elemento al final | valor a introducir array.push(valor) | -- |
| splice | Añadir o eliminar elementos | 
| at | Obtener el valor almacenado en una posición |
| sort | Ordenar el array | -- | -- |
| find  | Buscar un elemento que cumplen la condición|
| includes | Comprobar si contiene un elemento |
| length  | Conocer el tamanño del array | array.length | tamaño del array |
| filter  |  Todos los elemento que cumplen la condición|

## Set 

### Métodos 

| Método | Descripción | Entrada | Salida |
| ------ | ----------- | ----------- | ----------- |
|let set = new Set()| Inicia un set vacio| -- | -- |
|set.add("valor")| Inserta un valor en el set| -- | -- |
|let set = new Set(['a','b','c']) | Inicia un set con valores| -- | -- |
| let set = new Set(array)  | Convierte un array en set, quitando duplicados| -- | -- |
| let set = new Set(array) | Convierte un array en set, quitando duplicados| -- | -- |
| set.forEach( function( valor ) { //Codigo }) | Comprueba si existe una clave | -- | -- |


## Map 

### Métodos 

| Método | Descripción | Entrada | Salida |
| ------ | ----------- | ----------- | ----------- |
| let set = new Map() | Inicia un map vacio| -- | -- |
| map.set("clave", "valor") | Inserta en un map| -- | -- |
| map.size | Devuelve el tamaño| -- | int |
| map.delete("clave") | Borra el map | -- | -- |
| map.clear | Borra el contenido del map | -- | -- |
| map.has("clave") | Comprueba si existe una clave | -- | -- |
| map.forEach( function(clave, valor) { //Codigo }) | Comprueba si existe una clave | -- | -- |

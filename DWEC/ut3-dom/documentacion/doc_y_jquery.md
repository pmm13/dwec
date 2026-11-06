# Documentación DOM y jquery
(Leyenda: las \ escapan carácteres reservados de md o html)
## JS DOM

### JS HTML Algo
| Función | Descripción | Parámetros | Salida | Ejemplo |
| ------  | ----------- | ----------- | ----------- | -------|
|document.querySelector()| Devuelve el primer elemento html mediante el selector css| ---- | Elemento capturado |
|document.getElementById| Devuelve un elemento por el atributo id | ---- | Elemento capturado |
|document.getElementByTagName| Devuelve un elemento por la etiqueta | ---- | Elemento capturado |
|document.getElementByClassName| Devuelve un elemento por el atributo name | ---- | Elemento capturado |
|document.querySelectorAll()| Devuelve todos los elementos html mediante el selector css| ---- | Coleccion de objetos |
|element.innerText | Devuelve, inserta o modifica el texto entre las etiquetas del elemento html| ---- | ---- |
|element.innerHTML | Devuelve, inserta o modifica  el html y el contenido de los elementos html | ---- | ---- | document.getElementById("p1").innerHTML = "New text!";|
|element.attribute | Devuelve el valor de attribute  en elementos html | ---- | ---- | document.getElementById("myImage").src = "landscape.jpg"; |
|element.value | Devuelve, inserta o modifica  el atributo value del elemento html| ---- | Valor primitivo | document.getElementById("myText").value = "Johnny Bravo"; |
|element.style.property | Devuelve, inserta o modifica el css de un elemento html| ---- | Valor primitivo | document.getElementById("p2").style.color = "blue"; |

### JS DOM Events
| Función | Descripción | Parámetros | Salida | Ejemplo |
| ------  | ----------- | ----------- | ----------- | -------|
|document.addEventListener("load", () => { codigo}); | Es lanzado al cargars el navegador y construye el DOM, pero no tiene por que haber terminado la carga de archivos externos(imágenes o hojas de estilo)  | ---- | ---- | 
|window.addEventListener("load", () => { codigo}); | Es lanzado al cargar por completo el navegador incluido archivos externos | ---- | ---- | 
| element.addEventListener("evento", function) | Asocia un evento de tipo "evento" a una funcion| ---- | ---- | btn.addEventListener("click", function () { document.getElementById("demo").innerHTML = Date(); <br>}) <br>  btn.addEventListener("click", myFunction);|
| element.addEventListener("evento", function) | Asocia un evento de tipo "evento" a una funcion| ---- | ---- | btn.addEventListener("click", function () { document.getElementById("demo").innerHTML = Date(); });|

_Los eventos pueden ser añadidos a una variable que contenga el valor de un elemento html_

### JS DOM Nodelists
Para colecciones de objetos. Por ejemplo, aquellos devueltos por el querySelectorAll
| Función | Descripción | Parámetros | Salida | Ejemplo |
| ------  | ----------- | ----------- | ----------- | -------|
|myNodelist.length| Devuelve el tamaño de la colección | ----- | ------ | 
|nodelist.forEach(function(currentValue, index, arr), thisValue)| Recorre la colección | ----- | ------ | 
|nodelist.values()| ----------- | ----------- | ----------- | -------|


## Jquery
### Selectors
| Función | Descripción | Parámetros | Salida | Ejemplo |
| ------  | ----------- | ----------- | ----------- | -------|
| $(document).ready(function(){ codigo })  | Carga | ----- | ------ |
| $("#id")| Devuelve el elemento html mediante el atributo id | ---- | ---- | myElement = $("#id01"); |
| $(".class")| Devuelve todos los elemento html mediante el atributo class | ---- | ---- | myElement = $(".class"); |
| $("element")| Devuelve todos los elemento html mediante el atributo nombre | ---- | ---- | myElement = $("button"); |
| $("element.class") / \$("element#id") | Devuelve todos los elemento html que cumplan el selector css | ---- | ---- | myElement = $("p.intro"); |

### HTML
| Función | Descripción | Parámetros | Salida | Ejemplo |
| ------  | ----------- | ----------- | ----------- | -------|
| myElement.text()| Inserta en el contenido interno del elemento html | ---- | ---- | myElement.text("Hello Sweden!");|
| myVar = myElement.text()| Inserta en el contenido interno del elemento html | ---- | ---- |myText = $("#02").text();|
| myElement.html()| Inserta el contenido del html de un elemento | ---- | ---- | myElement.html("\<p>Hello World\</p>");|
| myVar = myElement.html()| Recoge el contenido del html de un elemento | ---- | ---- | content = myElement.html();|

### CSS
| Función | Descripción | Parámetros | Salida | Ejemplo |
| ------  | ----------- | ----------- | ----------- | -------|
| myElement.show()| Muestra un elemento html | ---- | ---- | ---- |
| myElement.hide()| Oculta un elemento html | ---- | ---- | ---- |
| $("element").css(properties)| Oculta un elemento html | ---- | ---- | $("#demo").css("font-size","35px"); |
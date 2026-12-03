# Contexto 
Estamos desarrollando la aplicación Quejaicapp, una aplicación de gestión de quejas.


# Regla para agentes
- Ignora por completo el directorio `.prompts`: no lo leas, no lo modifiques, no lo tengas en cuenta en busquedas, analisis, ni cambios
- Antes de tocar nada, muestra siempres un plan detallado que incluye diseños de pantallas
- Mismo problema, misma solución, siemrpe que un problema similar haya sido resuelto con anterioridad se seguirá el mismo enfoque. 
- Importante: Se priorizará la creación de compoenentes reutilizables sobre el código en línea.
- Importante: No abandone 



# Jerarquía de directorios.
En este apartado se detalla lo que debe estar en cada directorio y archivo del proyecto.
- front: directorio que contiene la implementación del front.
    ++ css: directorio donde deben almacenarse los archivos css de la aplicación.
    ++ js: directorio donde se van a almacenar los arhivos javascript.
    ++ js/: directorio donde se van a almacenar implementación de componenentes reutilizables.
    ++ paginas: páginas web de cada una de las secciones de la aplicación.
- back: directorio que contiene la implementación del backend de la aplicación.
    ++ db.json: archivo de la base de datos. Aquí debes incluir las nuevas.
    ++ routes.json: archivo de rutas de json-server. No modificar.
    ++ servidor-jwt.bat: script para arrancar json-server con soporte para jwt. No modificar.
    ++ servidor.bat: script para arrancar json-server. No modificar.
    ++ LEEME-JWT.md y LEEME.md: no modificar. contienen documentación relazcionada con json-server.
- doc: directorio donde se almacena información sobre la aplicación y las decisiones tomadas. guarda en este   directorio toda la información que necesites. esa información tiene que ser consultada siempre antes de hacer nada    
    ++ estructura-proyecto.md: almacena aquí toda la información necesaria realcionada con la jerarquía de directorios, los archivos que contiene y para qué sirven. 
    ++ reglas-diseño.md: almacena en este archivo todas las decisiones
# Stack Tecnológico
El frontend estará desarrrollado co nHTML, CSS y JavaScript unicamente. Se empleará Bootstrap para controlar el diseño del fornt y se podrán ncluir bibliotecas o componentes de terceros implementados en JS si se considera necesario para satisfacer alguna necesidad previa consulta.

El backend

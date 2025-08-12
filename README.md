# CLASE 3 - Programación Orientada a Prototipos
## 1. ¿Qué diferencias, ventajas y desventajas encontrás entre usar funciones constructoras con prototype y usar class?
### Ventajas y desventajas de usar ```class```:
* Permite usar getter y setters.
* No necesitas manipular el prototype manualmente
* Es más familiar con otros tipos de lenguaje
* Puede ocultar la naturaleza prototípica de JavaScript para principiantes.
### Ventajas y desventajas de usar ```prototype```:
* Puedes manipular el prototipo de manera más dinámica.
* Puede ejecutarse en motores de JS más antiguos. 
* La herencia es más complicada de implementar.
* Puedes decidir qué métodos agregar al prototipo después de la definición.
## 2. ¿Cuáles son las ventajas de usar getters y setters?
* Permite que el usuario no tenga acceso directo a los campos y de esta manera no los pueda modificar sin la utilización de un setter
* Permite las validaciones de los campos antes de ser modificados.
## 3. ¿Qué problemas pueden surgir al modificar prototipos nativos como String? 
Se pueden sobreescribir los métodos y atributos originales y terminar rompiendo funcionalidades y/o librerias que dependan de estos, generando comportamiento inesperado por parte del sistema.
## 4. Teniendo en cuenta un objeto personPrototype que contiene un método greet, ¿qué diferencias encontrás entre asignar ese método directamente al prototype de una función constructora o usar Object.assign?
```Object.assign()``` copia varios métodos y propiedades de objeto al prototype indicado.
```Person.prototype.greet``` =  asigna un solo y especifico método al prototype de Person.
La principal diferencia entre los dos es la cantidad y espeficidad a la hora de asignar métodos,con ```Òbject.assign()``` podés asignar todos los métodos (incluídos los que quieras asignar), mientras que con asignar un sólo metodo podés controlar que métodos querés y cuáles no.

# CLASE 3 - Programación Orientada a Prototipos
1. ¿Qué diferencias, ventajas y desventajas encontrás entre usar funciones constructoras con prototype y usar class?
> Al usar prototype se puede dividir los métodos y los atributos y en diferentes bloques mientras que en la clase tiene que realizarse todo al mismo tiempo
2. ¿Cuáles son las ventajas de usar getters y setters?
> El usuario no podrá acceder a los atributos directamente y no se podran modificar datos de los prototipos.
3. ¿Qué problemas pueden surgir al modificar prototipos nativos como String? 
> Se pueden sobreescribir los métodos y atributos originales y terminar rompiendo funcionalidades que dependan de estos.
4. Teniendo en cuenta un objeto personPrototype que contiene un método greet, ¿qué diferencias encontrás entre asignar ese método directamente al prototype de una función constructora o usar Object.assign?
> Object.assign permite agregar el método en un futuro mientras que la asignacion directa crea el método en el constructor.
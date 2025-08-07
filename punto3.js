String.prototype.concatenarPalabra = function(palabra){
    return (`${this}`+ ` `+ `${palabra}`)
}
const frase = "Hola"
console.log(frase.concatenarPalabra("señor"))

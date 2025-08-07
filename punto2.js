//PUNTO 2
class cuentaBancaria {
    #saldo
    titular
    constructor(titular,saldoInicial){
        this.#saldo = saldoInicial;
        this.titular = titular
    }
    getSaldo(){
        return this.#saldo
    }
    setSaldo(saldo){
    if (saldo < this.#saldo ) return console.log("Saldos insuficientes")
    console.log("Saldo original: " + this.#saldo)
    this.#saldo += saldo
    console.log("Saldo actualizado: " + this.#saldo)
    }
}

const cuentaSecundaria = new cuentaBancaria("Eze",2000)
console.log("Tu saldo es",cuentaSecundaria.getSaldo())
cuentaSecundaria.setSaldo(-3000)
cuentaSecundaria.setSaldo(3000)
console.log(cuentaSecundaria.getSaldo())


function CuentaBancaria(titular, saldoInicial){
    this.titular = titular
    this.saldo = saldoInicial
}


const CuentaBancariaPrototype = {
    depositar(monto){
        console.log("Deposito de: " + monto)
        this.saldo = this.saldo + monto
    },
    extraer(monto){
        if (monto > this.saldo) return console.log("Fondos Insuficientes")
        console.log("Extracción de: " + monto)
        this.saldo = this.saldo - monto
    },
    consultarSaldo(){
        console.log(`Saldo Actual: $${this.saldo}`)
    }
}

Object.assign(CuentaBancaria.prototype, CuentaBancariaPrototype)

CuentaBancaria.prototype.depositar = CuentaBancariaPrototype.depositar
CuentaBancaria.prototype.extraer = CuentaBancariaPrototype.extraer
CuentaBancaria.prototype.consultarSaldo = CuentaBancariaPrototype.consultarSaldo

const miCuenta = new CuentaBancaria("Eze",2000)

console.log(miCuenta)
miCuenta.extraer(3000)
miCuenta.depositar(1000)
miCuenta.consultarSaldo()



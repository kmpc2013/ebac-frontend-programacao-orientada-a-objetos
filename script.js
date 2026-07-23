class Parquimetro {
    constructor(valor) {
        this.valor = Number(valor)
    }

    verificarValor() {
        return this.valor >= 1.00
    }

    calcularTempo() {
        if (this.valor >= 3.00) {
            return 120
        } else if (this.valor >= 1.75) {
            return 60
        } else if (this.valor >= 1.00) {
            return 30
        }
    }

    calcularTroco() {
        if (this.valor >= 3.00) {
            return this.valor - 3.00
        } else if (this.valor >= 1.75) {
            return this.valor - 1.75
        } else if (this.valor >= 1.00) {
            return this.valor - 1.00
        }
    }

    gerarResultadoSucesso(tempo, troco) {
        document.getElementById("result").textContent = `Tempo: ${tempo}, Troco: R$ ${troco.toFixed(2)}`
    }

    gerarResultadoFalha() {
        document.getElementById("result").textContent = `Valor insuficiente para o tempo minimo de permanencia`
    }
}

class InterfaceParquimetro {
    constructor() {
        document.getElementById("btnComprar").addEventListener('click', () => {
            this.comprar()
        })
    }

    comprar() {
        let valor = Number(document.getElementById("valor").value)
        const parquimetro = new Parquimetro(valor)
        if (Number(parquimetro.verificarValor()) == true) {
            let tempo = Number(parquimetro.calcularTempo())
            let troco = Number(parquimetro.calcularTroco())
            parquimetro.gerarResultadoSucesso(tempo,troco)
        } else {
            parquimetro.gerarResultadoFalha()
        }        
    }
}

const interfaceParquimetro = new InterfaceParquimetro()
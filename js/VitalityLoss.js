// PADRÃO DECORATOR: permite acrescentar uma alteração ao cálculo de perda de energia.

export class VitalityLoss {
    calculate() {
        return 10;
    }
}

// Decorator que modifica o cálculo original.
class VitalityLossDecorator {
    constructor(lossCalculator) {
        this.lossCalculator = lossCalculator;
    }

    calculate() {
        return this.lossCalculator.calculate();
    }
}

// Reduz a perda de energia após receber carinho.
export class CareDecorator extends VitalityLossDecorator {
    calculate() {
        return Math.max(1, this.lossCalculator.calculate() - 2);
    }
}
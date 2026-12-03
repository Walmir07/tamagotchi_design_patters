// PADRÕES SINGLETON: Singleton garante um único porquinho.

// DEPENDENCY INJECTION: As dependências (gerenciador de estado e observadores) são recebidas pelo construtor, em vez de serem criadas dentro da classe.

import { MoodSelector } from "./MoodStrategy.js";
import { FoodFactory } from "./Food.js";
import { VitalityLoss, CareDecorator } from "./VitalityLoss.js";

export class Pig {
    static myself;

    constructor({ stateManager, observers = [] } = {}) {
        if (Pig.myself) {
            return Pig.myself;
        }

        if (!stateManager) {
            throw new Error("O Pig precisa receber um stateManager.");
        }

        this.status = {
            hunger: 50,
            energy: 50,
            happiness: 50
        };

        this.stateManager = stateManager;
        this.observers = [...observers];
        this.protectionTicks = 0;
        this.updateMood();

        Pig.myself = this;
    }

    static instance(dependencies) {
        if (!Pig.myself) {
            Pig.myself = new Pig(dependencies);
        }
        return Pig.myself;
    }

    // O estado de vida é consultado pelo State; não é uma variável duplicada.
    get isDead() {
        return this.stateManager.isDead();
    }

    // PADRÃO OBSERVER: permite registrar novos observadores sem duplicá-los.
    attach(observer) {
        if (observer && !this.observers.includes(observer)) {
            this.observers.push(observer);
        }
    }

    notify(event) {
        this.observers.forEach(observer => observer.update(this, event));
    }

    // PADRÃO STRATEGY: seleciona a estratégia de apresentação do humor atual.
    updateMood() {
        this.mood = MoodSelector.choose(this.status, this.isDead);
    }

    limitValues() {
        this.status.hunger = Math.max(0, Math.min(100, this.status.hunger));
        this.status.energy = Math.max(0, Math.min(100, this.status.energy));
        this.status.happiness = Math.max(0, Math.min(100, this.status.happiness));
    }

    feed() {
        if (!this.stateManager.canAct()) return;

        // PADRÃO FACTORY: a fábrica escolhe qual alimento criar conforme os atributos.
        const food = FoodFactory.create(this);
        food.feed(this);
        this.updateMood();
        this.notify({ type: "feed", foodName: food.name });
    }

    receiveAffection() {
        if (!this.stateManager.canAct()) return;

        this.status.happiness += 25;
        this.limitValues();
        this.protectionTicks = 3;
        this.updateMood();
        this.notify({ type: "affection" });
    }

    scold() {
        if (!this.stateManager.canAct()) return;

        this.status.happiness -= 25;
        this.status.energy -= 10;
        this.limitValues();
        this.checkGameOver();
        this.updateMood();
        this.notify({ type: "scold" });
    }

    checkGameOver() {
        if (this.status.energy <= 0 && !this.isDead) {
            // PADRÃO STATE: ao ficar sem energia, o porquinho muda para DeadState.
            this.stateManager.setDead();
        }
    }

    tick() {
        if (!this.stateManager.canTick()) return;

        this.status.hunger += 4;
        this.status.happiness -= 2;

        // PADRÃO DECORATOR: o cálculo pode ser envolvido para reduzir temporariamente
        // a perda de energia durante os três ciclos após receber carinho.
        let lossCalculator = new VitalityLoss();
        if (this.protectionTicks > 0) {
            lossCalculator = new CareDecorator(lossCalculator);
            this.protectionTicks--;
        }

        this.status.energy -= lossCalculator.calculate();
        this.limitValues();
        this.checkGameOver();
        this.updateMood();
        this.notify({ type: "time" });
    }
}

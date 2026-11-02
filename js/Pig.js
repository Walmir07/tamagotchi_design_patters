// Singleton que garante a instância de apenas um porquinho.
import { MoodSelector } from "./MoodStrategy.js";
import { FoodFactory } from "./Food.js";
import { VitalityLoss, CareDecorator } from "./VitalityLoss.js";

export class Pig {
    static myself;

    constructor() {
        if (Pig.myself) {
            return Pig.myself;
        }

        this.status = {
            hunger: 50,
            energy: 50,
            happiness: 50
        };

        this.isDead = false;
        this.observers = [];
        this.protectionTicks = 0;

        this.updateMood();

        Pig.myself = this;
    }

    static instance() {
        if (!Pig.myself) {
            Pig.myself = new Pig();
        }

        return Pig.myself;
    }

    attach(observer) {
        this.observers.push(observer);
    }

    notify(event) {
        this.observers.forEach(observer => observer.update(this, event));
    }

    updateMood() {
        this.mood = MoodSelector.choose(this.status, this.isDead);
    }

    limitValues() {
        this.status.hunger = Math.max(0, Math.min(100, this.status.hunger));
        this.status.energy = Math.max(0, Math.min(100, this.status.energy));
        this.status.happiness = Math.max(0, Math.min(100, this.status.happiness));
    }

    feed() {
        if (this.isDead) return;

        const food = FoodFactory.create(this);

        food.feed(this);
        this.updateMood();
        this.notify({ type: "feed", foodName: food.name });
    }

    receiveAffection() {
        if (this.isDead) return;

        this.status.happiness += 25;
        this.limitValues();

        this.protectionTicks = 3;

        this.updateMood();
        this.notify({ type: "affection" });
    }

    scold() {
        if (this.isDead) return;

        this.status.happiness -= 25;
        this.status.energy -= 10;

        this.limitValues();
        this.checkGameOver();

        this.updateMood();
        this.notify({ type: "scold" });
    }

    checkGameOver() {
        if (this.status.energy <= 0) {
            this.isDead = true;
        }
    }

    tick() {
        if (this.isDead) return;

        this.status.hunger += 4;
        this.status.happiness -= 2;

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
//Padrão Factory para criação de comidas:

export class Food {
    constructor(name, hungerReduction, energyBonus) {
        this.name = name;
        this.hungerReduction = hungerReduction;
        this.energyBonus = energyBonus;
    }

    feed(pig) {
        pig.status.hunger -= this.hungerReduction;
        pig.status.energy += this.energyBonus;
        pig.limitValues();
    }
}

class RegularFood extends Food {
    constructor() {
        super("ração", 30, 8);
    }
}

class SpecialFood extends Food {
    constructor() {
        super("comida reforçada", 45, 15);
    }
}

export class FoodFactory {
    static create(pig) {
        if (pig.status.hunger >= 60 || pig.status.energy <= 35) {
            return new SpecialFood();
        }

        return new RegularFood();
    }
}
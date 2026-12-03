// PADRÃO STATE: Controla o ciclo de vida do porquinho (vivo ou morto).

class AliveState {
    canAct() {
        return true;
    }

    canTick() {
        return true;
    }

    isDead() {
        return false;
    }
}

class DeadState {
    canAct() {
        return false;
    }

    canTick() {
        return false;
    }

    isDead() {
        return true;
    }
}

// Gerenciador que troca o estado atual do porquinho.
export class PigStateManager {
    constructor() {
        this.currentState = new AliveState();
    }

    setDead() {
        this.currentState = new DeadState();
    }

    canAct() {
        return this.currentState.canAct();
    }

    canTick() {
        return this.currentState.canTick();
    }

    isDead() {
        return this.currentState.isDead();
    }
}

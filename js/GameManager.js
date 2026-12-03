// PADRÕES SINGLETON: Singleton mantém um único gerenciador de tempo.

// DEPENDENCY INJECTION: O Pig é recebido por parâmetro.

export class GameManager {
    static myself;

    constructor(pig) {
        if (GameManager.myself) {
            return GameManager.myself;
        }

        this.pig = pig;
        this.timer = null;

        GameManager.myself = this;
    }

    static instance(pig) {
        if (!GameManager.myself) {
            return new GameManager(pig);
        }

        return GameManager.myself;
    }

    start() {
        if (this.timer) return;

        this.timer = setInterval(() => {
            this.pig.tick();

            if (this.pig.isDead) {
                this.stop();
            }
        }, 5000);
    }

    stop() {
        clearInterval(this.timer);
        this.timer = null;
    }
}
// Strategy para definir a mensagem e a imagem de um humor.

class MoodStrategy {
    getMessage() {
        return "O porquinho está bem.";
    }

    getImage() {
        return "./images/pig_normal.png";
    }

    getSoundName() {
        return "normal";
    }
}

class HappyMood extends MoodStrategy {
    getMessage() {
        return "O porquinho está feliz!";
    }

    getImage() {
        return "./images/pig_lovely.png";
    }

    getSoundName() {
        return "happy";
    }
}

class NormalMood extends MoodStrategy {
    getMessage() {
        return "O porquinho está tranquilo.";
    }

    getImage() {
        return "./images/pig_normal.png";
    }

    getSoundName() {
        return "normal";
    }
}

class SadMood extends MoodStrategy {
    getMessage() {
        return "O porquinho está triste. Cuide dele!";
    }

    getImage() {
        return "./images/pig_sad.png";
    }

    getSoundName() {
        return "sad";
    }
}

class DeadMood extends MoodStrategy {
    getMessage() {
        return "Fim de jogo! O porquinho ficou sem energia.";
    }

    getImage() {
        return "./images/pig_dead.png";
    }

    getSoundName() {
        return "sad";
    }
}

export class MoodSelector {
    static choose(status, isDead) {
        if (isDead) return new DeadMood();

        if (
            status.happiness === 100 ||
            status.energy === 100
        ) {
            return new HappyMood();
        }

        if (
            status.happiness === 0 ||
            status.hunger === 100 ||
            status.energy === 0
        ) {
            return new SadMood();
        }

        return new NormalMood();
    }
}
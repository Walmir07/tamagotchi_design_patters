// PADRÃO OBSERVER: recebe notificações do Pig e atualiza imagem, mensagem, barras e botões.

export class InterfaceManager {
    constructor() {
        this.pigImage = document.getElementById("pigImage");
        this.statusMessage = document.getElementById("statusMessage");
        this.restartButton = document.getElementById("restartButton");

        this.bars = {
            hunger: {
                value: document.getElementById("hungerValue"),
                fill: document.getElementById("hungerFill")
            },
            energy: {
                value: document.getElementById("energyValue"),
                fill: document.getElementById("energyFill")
            },
            happiness: {
                value: document.getElementById("happinessValue"),
                fill: document.getElementById("happinessFill")
            }
        };

        this.actionButtons = [
            document.getElementById("affectionButton"),
            document.getElementById("feedButton"),
            document.getElementById("scoldButton")
        ];
    }

    update(pig, event) {
        const isFeeding = event && event.type === "feed" && !pig.isDead;
        const isAffection = event && event.type === "affection" && !pig.isDead;
        const isScolding = event && event.type === "scold" && !pig.isDead;

        if (isFeeding) {
            this.pigImage.src = "./images/pig_eating.png";
            this.statusMessage.textContent = "O porquinho está comendo!";
            this.resetToMoodAfterDelay(pig);
        } 
        else if (isAffection) {
            this.pigImage.src = "./images/pig_happy.png";
            this.statusMessage.textContent = "Deu carinho!";
            this.resetToMoodAfterDelay(pig);
        } 
        else if (isScolding) {
            this.pigImage.src = "./images/pig_sad.png";
            this.statusMessage.textContent = "Você deu bronca!";
            this.resetToMoodAfterDelay(pig);
        }  
        else {
            this.pigImage.src = pig.mood.getImage();
            this.statusMessage.textContent = pig.mood.getMessage();
        }

        this.updateBar(this.bars.hunger, pig.status.hunger);
        this.updateBar(this.bars.energy, pig.status.energy);
        this.updateBar(this.bars.happiness, pig.status.happiness);

        if (pig.isDead) {
            this.actionButtons.forEach(button => button.disabled = true);
            this.restartButton.hidden = false;
        }
    }

    resetToMoodAfterDelay(pig) {
        clearTimeout(this.actionTimer);
        this.actionTimer = setTimeout(() => {
            this.pigImage.src = pig.mood.getImage();
            this.statusMessage.textContent = pig.mood.getMessage();
        }, 1600);
    }

    updateBar(bar, value) {
        const amount = Math.round(value);
        bar.value.textContent = amount;
        bar.fill.style.width = amount + "%";
        bar.fill.style.backgroundColor = "#4CAF50";
    }
}
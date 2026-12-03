// PADRÃO FACADE: Centraliza a inicialização e encaminha os cliques para os comandos correspondentes.

// PADRÃO DEPENDENCY INJECTION: Pig e GameManager são recebidos prontos, em vez de serem criados aqui.

import {
    AffectionCommand,
    FeedCommand,
    ScoldCommand,
    RestartCommand
} from "./Commands.js";

export class GameFacade {
    constructor({ pig, gameManager }) {
        this.pig = pig;
        this.gameManager = gameManager;

        // Os comandos recebem Pig por injeção de dependência.
        this.commands = {
            affection: new AffectionCommand(this.pig),
            feed: new FeedCommand(this.pig),
            scold: new ScoldCommand(this.pig),
            restart: new RestartCommand()
        };
    }

    start() {
        // Observer: avisa InterfaceManager e SoundManager que o jogo começou.
        this.pig.notify({ type: "start" });
        this.gameManager.start();
        this.bindButtons();
    }

    bindButtons() {
        document.getElementById("affectionButton").addEventListener("click", () => {
            this.execute("affection");
        });

        document.getElementById("feedButton").addEventListener("click", () => {
            this.execute("feed");
        });

        document.getElementById("scoldButton").addEventListener("click", () => {
            this.execute("scold");
        });

        document.getElementById("restartButton").addEventListener("click", () => {
            this.execute("restart");
        });
    }

    execute(commandName) {
        const command = this.commands[commandName];
        if (command) {
            command.execute();
        }
    }
}

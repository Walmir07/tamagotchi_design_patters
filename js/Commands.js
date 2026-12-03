// PADRÃO COMMAND: Cada ação é representada por um objeto com o método execute().

export class AffectionCommand {
    constructor(pig) {
        this.pig = pig;
    }

    execute() {
        this.pig.receiveAffection();
    }
}

export class FeedCommand {
    constructor(pig) {
        this.pig = pig;
    }

    execute() {
        this.pig.feed();
    }
}

export class ScoldCommand {
    constructor(pig) {
        this.pig = pig;
    }

    execute() {
        this.pig.scold();
    }
}

export class RestartCommand {
    execute() {
        window.location.reload();
    }
}
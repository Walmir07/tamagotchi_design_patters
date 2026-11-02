import { Pig } from "./Pig.js";
import { InterfaceManager } from "./InterfaceManager.js";
import { SoundManager } from "./SoundManager.js";
import { GameManager } from "./GameManager.js";

// Instâncias principais
const pig = Pig.instance();
const interfaceManager = new InterfaceManager();
const soundManager = new SoundManager();
const gameManager = GameManager.instance(pig);

// Registra os observadores.
pig.attach(interfaceManager);
pig.attach(soundManager);

pig.notify({ type: "start" });
gameManager.start();

document.getElementById("affectionButton").onclick = () => {
    pig.receiveAffection();
};

document.getElementById("feedButton").onclick = () => {
    pig.feed();
};

document.getElementById("scoldButton").onclick = () => {
    pig.scold();
};

document.getElementById("restartButton").onclick = () => {
    window.location.reload();
};
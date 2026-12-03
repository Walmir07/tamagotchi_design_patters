// DEPENDENCY INJECTION: Criados os objetos e conectada as dependências nos objetos únicos do Singleton.

import { Pig } from "./Pig.js";
import { PigStateManager } from "./PigState.js";
import { InterfaceManager } from "./InterfaceManager.js";
import { SoundManager } from "./SoundManager.js";
import { GameManager } from "./GameManager.js";
import { GameFacade } from "./GameFacade.js";

// InterfaceManager e SoundManager são observadores injetados no Pig.
const interfaceManager = new InterfaceManager();
const soundManager = new SoundManager();
const stateManager = new PigStateManager();

// O porquinho recebe StateManager e observadores.
const pig = Pig.instance({
    stateManager,
    observers: [interfaceManager, soundManager]
});

// GameManager recebe Pig pelo construtor/instance().
const gameManager = GameManager.instance(pig);

// FACADE: a interface conversa com a aplicação por meio desta fachada.
const game = new GameFacade({ pig, gameManager });
game.start();
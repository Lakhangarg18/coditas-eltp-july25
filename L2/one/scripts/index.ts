import { attachQuestions, handleLevelClick } from "./event-handler.js";
import { levelBtns } from "./references.js";
import { subscribe } from "./store.js";

const main = async () => {
    for (const levelBtn of levelBtns) {
        levelBtn.addEventListener("click", handleLevelClick)
    }
}

subscribe("questions", attachQuestions)

main();
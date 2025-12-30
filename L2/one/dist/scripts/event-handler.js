var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { getQuestions } from "./api.js";
import { update } from "./store.js";
export const handleLevelClick = (e) => __awaiter(void 0, void 0, void 0, function* () {
    const button = e.target;
    const level = button.getAttribute("data-level");
    if (!level) {
        throw "Level not defined on button";
    }
    const questions = yield getQuestions();
    const filteredQuestions = questions.filter(q => q.difficulty === level);
    const randomQuestions = [];
    while (randomQuestions.length != 5) {
        const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
        randomQuestions.push(filteredQuestions[randomIndex]);
        filteredQuestions.splice(randomIndex, 1);
    }
    update("questions", randomQuestions);
    update("currentQuestionIndex", 0);
});
export const attachQuestions = (questions) => {
    let currentIndex = 0;
    const attachQuestion = (question) => {
        // attaching logic here..
    };
    const onNextClicked = () => {
        if (currentIndex === questions.length - 1) {
            // finish the quiz
            return;
        }
        currentIndex++;
        attachQuestion(questions[currentIndex]);
    };
    const onPrevClicked = () => {
        if (currentIndex === 0) {
            return;
        }
        currentIndex--;
        attachQuestion(questions[currentIndex]);
    };
    attachQuestion(questions[0]);
};

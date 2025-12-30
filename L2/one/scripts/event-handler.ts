import { getQuestions } from "./api.js";
import { update } from "./store.js";
import { Question } from "./types.js";

export const handleLevelClick = async (e: Event) => {
    const button = e.target as HTMLButtonElement;
    const level = button.getAttribute("data-level");

    if(!level) {
        throw "Level not defined on button";
    }

    const questions = await getQuestions();

    const filteredQuestions = questions.filter(q => q.difficulty === level);
    const randomQuestions = [];

    while (randomQuestions.length != 5) {
        const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
        randomQuestions.push(filteredQuestions[randomIndex]);
        filteredQuestions.splice(randomIndex, 1);
    }

    update("questions", randomQuestions);
    update("currentQuestionIndex", 0);
}

export const attachQuestions = (questions: Question[]) => {
    let currentIndex = 0;

    const attachQuestion = (question: Question) => {
        // attaching logic here..
    }

    const onNextClicked =() => {
        if(currentIndex === questions.length - 1) {
            // finish the quiz

            return;
        } 

        currentIndex++;
        attachQuestion(questions[currentIndex]);
    }

    const onPrevClicked = () => {
        if(currentIndex === 0) {
            return;
        }

        currentIndex--;
        attachQuestion(questions[currentIndex])
    }

    attachQuestion(questions[0]);
}
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { fetch } from "./mock-be.js";
import { environment } from "../env.js";
const send = (url_1, ...args_1) => __awaiter(void 0, [url_1, ...args_1], void 0, function* (url, data = null, method = "GET") {
    try {
        const endpoint = environment.BASE_URL + url;
        const response = yield fetch(endpoint, {
            method,
            body: method != "GET" && method != "DELETE" ? JSON.stringify(data) : null,
            headers: {
                "ngrok-skip-browser-warning": "true",
                "Content-Type": "application/json"
            }
        });
        const responseData = yield response.json();
        return responseData;
    }
    catch (e) {
        console.log(e);
        throw e;
    }
});
const get = (url) => send(url);
const post = (url, data) => send(url, data, "POST");
export const getQuestions = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const questions = yield get("/questions");
        return questions;
    }
    catch (e) {
        console.log('could not get questions');
        throw e;
    }
});
export const postScore = (score) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield post("/scores", score);
    }
    catch (e) {
        console.log("could not save score");
    }
});

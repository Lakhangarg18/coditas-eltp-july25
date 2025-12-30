import { Endpoint, Method, Question, Score } from "./types.js";
import { fetch } from "./mock-be.js";
import { environment } from "../env.js";

const send = async <T>(url: Endpoint, data: unknown = null, method: Method = "GET"): Promise<T> => {
    try {
        const endpoint = environment.BASE_URL + url;
        const response = await fetch(endpoint, {
            method,
            body: method != "GET" && method != "DELETE" ? JSON.stringify(data): null,
            headers: {
                "ngrok-skip-browser-warning": "true",
                "Content-Type": "application/json"
            }
        });

        const responseData = await response.json();
        return responseData as T;
    } catch(e) {
        console.log(e);
        throw e;
    }
}

const get = <T>(url: Endpoint) => send<T>(url);
const post = <T>(url: Endpoint, data: any) => send<T>(url, data, "POST");


export const getQuestions = async () => {
    try {
        const questions = await get<Question[]>("/questions");
        return questions;
    } catch(e) {
        console.log('could not get questions');
        throw e;
    }
}

export const postScore = async (score: Score) => {
    try {
        await post("/scores", score);
    } catch (e) {
        console.log("could not save score");
    }

}
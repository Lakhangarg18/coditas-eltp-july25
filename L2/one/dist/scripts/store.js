const state = {
    level: "",
    questions: [],
    currentQuestionIndex: 0,
    loading: false,
    score: 0
};
const subcriptions = {};
export const subscribe = (key, handler) => {
    subcriptions[key] = [...(subcriptions[key] || []), handler];
};
// one key at a time for now.. full object kasa karaycha baghayla lagel.
export const update = (key, value) => {
    state[key] = value;
    for (const sub of subcriptions[key] || []) {
        sub(value);
    }
};

const state: { [key: string]: any } = {
    level: "",
    questions: [],
    currentQuestionIndex: 0,
    loading: false,
    score: 0
}

const subcriptions: { [key in keyof typeof state]?: ((obj: typeof state[key]) => void)[] } = {};

export const subscribe = (key: keyof typeof state, handler: (obj: typeof state[keyof typeof state]) => void) => {
    subcriptions[key] = [...(subcriptions[key] || []), handler];
}

// one key at a time for now.. full object kasa karaycha baghayla lagel.
export const update = (key: keyof typeof state, value: any) => {
    state[key] = value;
    for(const sub of subcriptions[key] || []) {
        sub(value)
    }
}


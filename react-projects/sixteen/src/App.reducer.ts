import { useState } from "react";

export const useCustomReducer = <T, A>(
    reducer: (currentState: T, action: A) => T,
    initialState: T
): [T, (action: A) => void] => {
    const [state, setState] = useState<T>(initialState);

    const dispatch = (action: A) => {
        const newState = reducer(state, action);
        setState(newState);
    }

    return [state, dispatch];
}

interface AppState {
    count: number;
}

type AppActions = {
    type: "INCREMENT" | "DECREMENT"
} | {
    type: "INCREMENT_BY" | "DECREMENT_BY",
    offset: number
}

export const AppReducer = (currentState: AppState, actions: AppActions): AppState => {
    switch (actions.type) {
        case "INCREMENT":
            return { ...currentState, count: currentState.count + 1 }
        case "DECREMENT":
            return { ...currentState, count: currentState.count - 1 }
        case "INCREMENT_BY":
            return { ...currentState, count: currentState.count + actions.offset }
        case "DECREMENT_BY":
            return { ...currentState, count: currentState.count - actions.offset }
    }

}
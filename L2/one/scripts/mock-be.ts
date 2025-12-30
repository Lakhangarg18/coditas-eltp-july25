import { Options, Endpoint } from "./types.js";

export const fetch = async (url: string, options: Options) => {
    const endpoint = url.split("/")[1]
    return {
        json: async () => {
            switch (url) {
                case "/questions":
                    return { json: () => [{ id: 1, question: "" }] }
                case "/scores":
                    return { json: () => ({}) }
            }
        }
    }
}
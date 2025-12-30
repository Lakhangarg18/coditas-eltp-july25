import { Application, json } from "express";
import { routes } from "./routes.data.js";


export const registerMiddlewares = (app: Application) => {
    app.use(json());

    for(let { path, router} of routes) {
        app.use(path, router);
    }
}
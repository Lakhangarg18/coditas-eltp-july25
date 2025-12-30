import { json, type Application, type NextFunction, type Request, type Response } from "express";
import { routes } from "./routes.data.js";
import { ResponseHandler } from "../utilities/response-handler.js";
import { authorize } from "../utilities/authorization.js";


export const registerMiddlewares = (app: Application) => {
    app.use(json());
    app.use(authorize);

    for(const {path, router} of routes) {
        app.use(path, router);
    }

    app.use((err: any, req: Request, res: Response, next: NextFunction) => {
        res.status(err.statusCode || 500).send(new ResponseHandler(null, err));
    });
}
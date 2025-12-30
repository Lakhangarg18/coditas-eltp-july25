import { Application, json, NextFunction, Request, Response } from 'express';
import { routes } from './routes.data.js';
import { ResponseHandler } from '../utility/response-handler.js';


export const registerMiddlewares = (app: Application) => {
    app.use(json());

    for(const { path, router } of routes) {
        app.use(path, router);
    }

    // ERROR HANDLING MIDDLEWARE
    app.use((err: any, req: Request, res: Response, next: NextFunction) => {
        res.status(err.status || 500).send(new ResponseHandler(null, err));
    });
}
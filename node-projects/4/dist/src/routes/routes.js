import { json } from 'express';
import { routes } from './routes.data.js';
import { ResponseHandler } from '../utility/response-handler.js';
export const registerMiddlewares = (app) => {
    app.use(json());
    for (const { path, router } of routes) {
        app.use(path, router);
    }
    // ERROR HANDLING MIDDLEWARE
    app.use((err, req, res, next) => {
        res.status(err.status || 500).send(new ResponseHandler(null, err));
    });
};

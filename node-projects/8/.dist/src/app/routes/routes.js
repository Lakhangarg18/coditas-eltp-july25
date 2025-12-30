import { json } from "express";
import { routes } from "./routes.data.js";
import { ResponseHandler } from "../utilities/response-handler.js";
import { authorize } from "../utilities/authorization.js";
export const registerMiddlewares = (app)=>{
    app.use(json());
    app.use(authorize);
    for (const { path, router } of routes){
        app.use(path, router);
    }
    app.use((err, req, res, next)=>{
        res.status(err.statusCode || 500).send(new ResponseHandler(null, err));
    });
};

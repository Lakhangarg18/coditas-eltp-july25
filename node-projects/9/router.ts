import { Router as ExpressRouter, RequestHandler } from "express";

const Router = (path: string) => {
    const router = ExpressRouter();

    const get = (path: string, middlewares: RequestHandler[], handler: RequestHandler, options: { isProtected: boolean }) => {
        
    }

    return {
        get
    }
}

export default Router;
import { RequestHandler, Router as ExpressRouter, Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

interface Options { isProtected?: boolean, permit?: (string | number)[] | "ALL" }

const Router = (modulePath: string) => {
    const router = ExpressRouter();

    const method = (
        method: "get" | "post" | "patch" | "put" | "delete",
        path: string,
        handler: RequestHandler,
        options: Options = { isProtected: true, permit: [] },
        router: ExpressRouter
    ) => {
        const middlewares: RequestHandler[] = [];

        if (options.isProtected) {
            middlewares.push(authorize)
        }

        if(options.permit !== "ALL") {
            middlewares.push(permit(options.permit ?? []))
        }

        router[method](path, middlewares, handler);
    }

    const get = (
        path: string,
        handler: RequestHandler,
        options: Options = { isProtected: true, permit: [] },
    ) => method("get", path, handler, options, router);

    const post = (
        path: string,
        handler: RequestHandler,
        options: Options = { isProtected: true, permit: [] },
    ) => method("post", path, handler, options, router);

    const put = (
        path: string,
        handler: RequestHandler,
        options: Options = { isProtected: true, permit: [] },
    ) => method("put", path, handler, options, router);

    const patch = (
        path: string,
        handler: RequestHandler,
        options: Options = { isProtected: true, permit: [] },
    ) => method("patch", path, handler, options, router);

    const deleter = (
        path: string,
        handler: RequestHandler,
        options: Options = { isProtected: true, permit: [] },
    ) => method("delete", path, handler, options, router);

    new Route(modulePath, router);

    return {
        get,
        post,
        put,
        patch,
        delete: deleter
    }
}

const authorize = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization;

        if (!token) {
            throw "UNAUTHORIZED";
        }
        const payload = verify(token, "SUPERSECRET");
        req.payload = payload;
        next();
    } catch (e) {
        next({ status: 401, message: "UNAUTHORIZED" });
    }
}

const permit = (permittedRoles: any[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            if (permittedRoles.includes(req.payload.role)) {
                return next();
            }

            throw "FORBIDDEN"
        } catch (e) {
            next({ status: 403, message: "FORBIDDEN" });
        }
    }
}

export default Router;


declare global {
    namespace Express {
        interface Request {
            payload: any;
            user: any;
        }
    }
}

export class Route {
    static registeredRoutes: Route[] = [];

    constructor(
        public path: string,
        public router: ExpressRouter
    ) {
        if(!this.path.startsWith("/")) throw new Error(`${this.path} needs to start with '/'`);
        if(Route.registeredRoutes.includes(this)) throw new Error(`${this.path} is already registered`);

        Route.registeredRoutes.push(this);
    }
}

export type Routes = Route[];

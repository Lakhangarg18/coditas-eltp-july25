import { NextFunction, Request, Response } from "express";

const validator = (part: "body" | "query" | "params") => (schema: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if(schema.every(key => req[part].hasOwn(key))) {
            return next();
        }

        next({ statusCode: 400, message: 'BAD REQUEST' });
    }
}


export const body = validator("body");
export const query = validator("query");
export const params = validator("params");

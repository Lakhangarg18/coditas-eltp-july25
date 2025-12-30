import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import { ZodSchema } from "zod/v3";

const validator = (part: "body" | "query" | "params") => (schema: ZodObject) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req[part]);
            next();
        } catch (e) {
            next({ statusCode: 400, message: 'BAD REQUEST', errors: e });
        }

    }
}


export const body = validator("body");
export const query = validator("query");
export const params = validator("params");

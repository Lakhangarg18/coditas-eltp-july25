import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";

const validateSchema = (part: "body" | "params" | "query") => (schema: ZodObject) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await schema.safeParseAsync(req[part]);

        if (result.success) {
            return next()
        }

        if (result.error) {
            next({ statusCode: 400, message: `${result.error.issues[0].path}: ${result.error.issues[0].message}` });
        }
    } catch (e) {
        throw e;
    }
}

export const body = validateSchema("body");
export const query = validateSchema("query");
export const params = validateSchema("params");
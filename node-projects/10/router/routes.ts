
import { Application, json, NextFunction, Request, Response } from "express";
import { readdirSync, statSync } from "fs";
import { join } from "path";
import { Route } from "./router";

const joinRoutingFiles = async (dir: string) => {
    const items = readdirSync(dir);

    for (const item of items) {
        const fullPath = join(dir, item);
        const stat = statSync(fullPath);

        if (stat.isDirectory()) await joinRoutingFiles(fullPath);

        if (item.endsWith('.routes.ts')) {
            console.log('REGISTERING: ', item);
            await import(join(fullPath));
        }
    }
};

export const registerRoutes = async (app: Application) => {
    try {
        await joinRoutingFiles(process.cwd());
        app.use(json());

        for (let route of Route.registeredRoutes) {
            app.use(route.path, route.router)
        }

        app.use((err: any, req: Request, res: Response, next: NextFunction) => {
            res.send(err);
        });
    } catch (e) {
        throw e;
    }
}
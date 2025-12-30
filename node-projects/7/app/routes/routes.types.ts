import type { Router } from "express";


export class Route {
    private static registeredPaths: string[] = []
    constructor(
        public path: string,
        public router: Router
    ) {
        if(!path.startsWith("/")) throw `${path} must start with "/"`;
        if(Route.registeredPaths.includes(path)) throw `${path} already registered`;

        Route.registeredPaths.push(path);
    }
}
export class Route {
    path;
    router;
    static registeredRoutes = [];
    constructor(path, router) {
        this.path = path;
        this.router = router;
        if (!path.startsWith("/"))
            throw new Error(`${path} needs to start with '/'`);
        if (Route.registeredRoutes.includes(path))
            throw new Error(`${path} is already defined`);
        Route.registeredRoutes.push(path);
    }
}

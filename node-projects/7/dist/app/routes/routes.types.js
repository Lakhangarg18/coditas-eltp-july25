export class Route {
    path;
    router;
    static registeredPaths = [];
    constructor(path, router) {
        this.path = path;
        this.router = router;
        if (!path.startsWith("/"))
            throw `${path} must start with "/"`;
        if (Route.registeredPaths.includes(path))
            throw `${path} already registered`;
        Route.registeredPaths.push(path);
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Route = void 0;
const express_1 = require("express");
const jsonwebtoken_1 = require("jsonwebtoken");
const Router = (modulePath) => {
    const router = (0, express_1.Router)();
    const method = (method, path, handler, options = { isProtected: true, permit: [] }, router) => {
        var _a;
        const middlewares = [];
        if (options.isProtected) {
            middlewares.push(authorize);
        }
        if (options.permit !== "ALL") {
            middlewares.push(permit((_a = options.permit) !== null && _a !== void 0 ? _a : []));
        }
        router[method](path, middlewares, handler);
    };
    const get = (path, handler, options = { isProtected: true, permit: [] }) => method("get", path, handler, options, router);
    const post = (path, handler, options = { isProtected: true, permit: [] }) => method("post", path, handler, options, router);
    const put = (path, handler, options = { isProtected: true, permit: [] }) => method("put", path, handler, options, router);
    const patch = (path, handler, options = { isProtected: true, permit: [] }) => method("patch", path, handler, options, router);
    const deleter = (path, handler, options = { isProtected: true, permit: [] }) => method("delete", path, handler, options, router);
    new Route(modulePath, router);
    return {
        get,
        post,
        put,
        patch,
        delete: deleter
    };
};
const authorize = (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) {
            throw "UNAUTHORIZED";
        }
        const payload = (0, jsonwebtoken_1.verify)(token, "SUPERSECRET");
        req.payload = payload;
        next();
    }
    catch (e) {
        next({ status: 401, message: "UNAUTHORIZED" });
    }
};
const permit = (permittedRoles) => {
    return (req, res, next) => {
        try {
            if (permittedRoles.includes(req.payload.role)) {
                return next();
            }
            throw "FORBIDDEN";
        }
        catch (e) {
            next({ status: 403, message: "FORBIDDEN" });
        }
    };
};
exports.default = Router;
class Route {
    constructor(path, router) {
        this.path = path;
        this.router = router;
        if (!this.path.startsWith("/"))
            throw new Error(`${this.path} needs to start with '/'`);
        if (Route.registeredRoutes.includes(this))
            throw new Error(`${this.path} is already registered`);
        Route.registeredRoutes.push(this);
    }
}
exports.Route = Route;
Route.registeredRoutes = [];

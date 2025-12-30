import { Router } from "express";
import authService from "./auth.service.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
import { body, query } from "../../utilities/validator.js";
import { Route } from "../../routes/routes.types.js";
import { credentialSchema } from "./auth.types.js";

const router = Router();

router.post("/register", async (req, res, next) => {
    try {
        const result = await authService.register(req.body);
        res.send(new ResponseHandler(result));
    } catch (e) {
        next(e);
    }
});

router.post("/login", body(credentialSchema), async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        res.send(new ResponseHandler(result));
    } catch (e) {
        next(e);
    }
});

export default new Route("/auth", router);
import { Router } from "express";
import authService from "./auth.service.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
import { body, query } from "../../utilities/validator.js";

const router = Router();

router.post("/register", body(["name", "email", "password"]), async (req, res, next) => {
    try {
        const result = await authService.register(req.body);
        res.send(new ResponseHandler(result));
    } catch (e) {
        next(e);
    }
})

router.post("/login", body(["email", "password"]), async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        res.send(new ResponseHandler(result));
    } catch (e) {
        next(e);
    }
})

export default router;
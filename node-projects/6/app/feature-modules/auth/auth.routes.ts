import { Router } from "express";
import { ResponseHandler } from "../../utilities/response-handler.js";
import authService from "./auth.service.js";

const router = Router();

router.post("/login", (req, res, next) => {
    try {
        const result = authService.login(req.body);
        res.send(new ResponseHandler(result));
    } catch (e) {
        next(e);
    }
});

router.post("/register", (req, res, next) => {
    try {
        const result = authService.register(req.body);
        res.send(new ResponseHandler(result));
    } catch (e) {
        next(e);
    }
});

export default router;
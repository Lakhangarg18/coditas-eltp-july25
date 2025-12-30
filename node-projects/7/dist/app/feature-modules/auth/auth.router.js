import { Router } from "express";
import authService from "./auth.service.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
const router = Router();
router.post("/register", async (req, res, next) => {
    try {
        const result = await authService.register(req.body);
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
router.post("/login", async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
export default router;

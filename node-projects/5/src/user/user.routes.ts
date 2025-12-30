import { Router } from "express";
import userService from "./user.service.js";

const router = Router();

router.get("/", (req, res, next) => {
    const result = userService.getAllUsers();
    res.send(result);
})

router.post("/", (req, res, next) => {
    const result = userService.createUser(req.body);
    res.send(result);
})

export default router;
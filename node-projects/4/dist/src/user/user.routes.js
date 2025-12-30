import { Router } from "express";
import userService from "./user.service.js";
import { ResponseHandler } from "../utility/response-handler.js";
const userRouter = Router();
userRouter.get("/", (req, res, next) => {
    try {
        const result = userService.getUsers();
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
userRouter.post("/", (req, res, next) => {
    try {
        const result = userService.createUser(req.body);
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
userRouter.put("/", (req, res, next) => {
    try {
        const result = userService.replaceUser(req.body);
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
userRouter.patch("/", (req, res, next) => {
    try {
        const result = userService.updateUser(req.body);
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
userRouter.delete("/:id", (req, res, next) => {
    try {
        const result = userService.deleteUser(req.params.id);
        res.send(new ResponseHandler(result));
    }
    catch (e) {
        next(e);
    }
});
export default userRouter;

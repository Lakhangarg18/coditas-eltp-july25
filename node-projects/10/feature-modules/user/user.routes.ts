import Router from "../../router/router";

const userRouter = Router("/user");

userRouter.get("/", (req, res, next) => {
    res.send("I cannot be reached")
})
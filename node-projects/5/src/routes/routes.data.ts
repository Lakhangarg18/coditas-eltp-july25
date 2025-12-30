import { Route, Routes } from "./routes.types.js";
import userRouter from "../user/user.routes.js";

export const routes: Routes = [
    new Route("/user", userRouter)
];
import authRouter from "../feature-modules/auth/auth.router.js";
import { Route } from "./routes.types.js";

export const routes: Route[] = [
    new Route("/auth", authRouter)
]
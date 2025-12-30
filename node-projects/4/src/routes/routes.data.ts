import userRouter from "../user/user.routes.js";
import productRouter from "../product/product.routes.js"
import { Route, Routes } from "./routes.types.js";

export const routes: Routes = [
    new Route("/user", userRouter),
    new Route("/product", productRouter)
];
import userRouter from "../user/user.routes.js";
import productRouter from "../product/product.routes.js";
import { Route } from "./routes.types.js";
export const routes = [
    new Route("/user", userRouter),
    new Route("/product", productRouter)
];

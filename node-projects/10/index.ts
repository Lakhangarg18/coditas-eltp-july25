import express from "express";
import { registerRoutes } from "./router/routes";

const startServer = async () => {
    try {
        const app = express();

        await registerRoutes(app);

        app.listen(
            3000,
            () => { console.log(`SERVER STARTED ON PORT 3000`) }
        )
    } catch (e) {
        console.log(e);
    }
}

startServer();
import express from "express";
import { connectToPostgres } from "./connections/pg.connection.js";

export const startServer = async () => {
    try {
        const app = express();

        await connectToPostgres();

        const { PORT } = process.env;
        app.listen(
            PORT,
            () => console.log(`SERVER STARTED ON PORT ${PORT}`)
        )
    } catch (e) {
        console.log("UNABLE TO START SERVER", e);
        process.exit(1);
    }
}
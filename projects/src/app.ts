import express from "express";
import { registerMiddlewares } from "./routing/routes.js";
import { connectToPostgres, sequelize } from "./connections/pg.connection.js";

export const startServer = async () => {
    try {
        const app = express();

        await connectToPostgres();
        registerMiddlewares(app);

        // console.log('Registered models:', Object.keys(sequelize.models));

        const {PORT} = process.env;
        app.listen(
            PORT,
            '0.0.0.0',
            () => console.log(`SERVER STARTED FROM ${PORT}`)
        )
    } catch (e) {
        console.log('COULD NOT START SERVER');
        process.exit(1);
    }
}
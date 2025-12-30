import express, { json } from 'express';
import { registerMiddlewares } from './routes/routes.js';
import { connectToPG } from './connections/pg.connection.js';

export const startServer = async () => {
    try {
        const app = express();

        await connectToPG();
        // import('./routes/routes.js').then(m => m.registerMiddlewares(app))
        registerMiddlewares(app);

        const { PORT } = process.env;
        app.listen(
            PORT,
            () => console.log(`SERVER STARTED ON PORT ${PORT}`)
        );
    } catch (e) {
        process.exit(1);
    }
}
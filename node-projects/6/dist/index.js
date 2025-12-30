import { config } from "dotenv";
config();
const { startServer } = await import('./app/app.js');
startServer();

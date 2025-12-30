import { config } from "dotenv";
// import { startServer } from "./src/app.js";

config(); // will stop working at some point in time.
import('./src/app.js').then(m => m.startServer());
// startServer();


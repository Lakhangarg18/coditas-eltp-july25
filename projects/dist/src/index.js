import { setupEnv } from './env.validator.js';
setupEnv();
const { startServer } = await import("./app.js");
startServer();

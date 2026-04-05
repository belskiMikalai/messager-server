import "reflect-metadata";
import "dotenv/config";
import { initializeDataSource } from "./data/index";
import { createWebSocketServer } from "./server";
import { handleRoutes } from "./server/routes";

await initializeDataSource();
handleRoutes();
await createWebSocketServer();

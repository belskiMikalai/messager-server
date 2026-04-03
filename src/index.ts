import "reflect-metadata";
import "dotenv/config";
import { initializeDataSource } from "./data/index";
import { createWebSocketServer } from "./server";

await initializeDataSource();
await createWebSocketServer();

import "reflect-metadata";
import "dotenv/config";
import { initializeDataSource } from "./data/index";
import { createWebSocketServer } from "./ws-server";

await initializeDataSource();
await createWebSocketServer();

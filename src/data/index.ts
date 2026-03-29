import { DataSource } from "typeorm";
import { User } from "./entity/user";
import { Message } from "./entity/message";
import { Chat } from "./entity/chat";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.PASSWORD) ?? 5432,
  username: process.env.DB_USERNAME ?? "admin",
  password: process.env.PASSWORD ?? "admin",
  database: process.env.DATABASE ?? "test",
  synchronize: true,
  logging: true,
  entities: [User, Message, Chat],
  subscribers: [],
  migrations: [],
});

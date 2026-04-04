import { DataSource } from "typeorm";
import { User } from "./entities/user.entity";
import { Message } from "./entities/message.entity";
import { Chat } from "./entities/chat.entity";
import { Session } from "./entities/session.entity";

export const dataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT) ?? 5432,
  username: process.env.DB_USERNAME ?? "postgres",
  password: process.env.PASSWORD ?? "admin",
  database: process.env.DB_NAME ?? "test",
  synchronize: true,
  logging: true,
  entities: [User, Message, Chat, Session],
  subscribers: [],
  migrations: [],
});

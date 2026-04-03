import { dataSource } from "../data-source";
import { Chat } from "../entities/chat.entity";

export const chatRepositroy = dataSource.getRepository(Chat);

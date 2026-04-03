import { dataSource } from "../data-source";
import { Message } from "../entities/message.entity";

export const messageRepository = dataSource.getRepository(Message);

import { Chat } from "../data/entities/chat.entity";
import { User } from "../data/entities/user.entity";
import { chatRepositroy } from "../data/repositories/chat.repository";

class ChatService {
  findAll(): Promise<Chat[]> {
    return chatRepositroy.find();
  }

  async createOne(name: string, creator: User): Promise<Chat> {
    const newChat = new Chat();
    newChat.name = name;
    newChat.users = [creator];

    const created = await chatRepositroy.save(newChat);

    return created;
  }
}

export const chatService = new ChatService();

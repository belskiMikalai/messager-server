import { Chat } from "../data/entities/chat.entity";
import { User } from "../data/entities/user.entity";
import { chatRepositroy } from "../data/repositories/chat.repository";
import { NotFoundError } from "../server/middleware/error.models";

class ChatService {
  findAll(): Promise<Chat[]> {
    return chatRepositroy.find();
  }

  async findOne(id: number): Promise<Chat> {
    const chat = await chatRepositroy.findOneBy({ id });

    if (!chat) {
      throw new NotFoundError();
    }

    return chat;
  }

  async createOne(
    name: string,
    creator: User,
    ...users: User[]
  ): Promise<Chat> {
    const newChat = new Chat();
    newChat.name = name;
    newChat.users = [creator, ...users];

    const created = await chatRepositroy.save(newChat);

    return created;
  }
}

export const chatService = new ChatService();

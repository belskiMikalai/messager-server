import { Chat } from "../data/entities/chat.entity";
import { Message } from "../data/entities/message.entity";
import { User } from "../data/entities/user.entity";
import { messageRepository } from "../data/repositories/message.repository";
import { chatService } from "./chat.service";

class MessageService {
  findAll(): Promise<Message[]> {
    return messageRepository.find();
  }

  async createOne(
    content: string,
    user: User,
    chatId: number,
  ): Promise<Message> {
    const newMessage = new Message();
    newMessage.content = content;
    newMessage.user = user;
    newMessage.chat = await chatService.findOne(chatId);

    return messageRepository.save(newMessage);
  }
}

export const messageService = new MessageService();

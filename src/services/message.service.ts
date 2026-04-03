import { Message } from "../data/entities/message.entity";
import { User } from "../data/entities/user.entity";
import { messageRepository } from "../data/repositories/message.repository";

class MessageService {
  findAll(): Promise<Message[]> {
    return messageRepository.find();
  }

  createOne(content: string, user: User): Promise<Message> {
    const newMessage = new Message();
    newMessage.content = content;
    newMessage.user = user;
    newMessage.chat;

    return messageRepository.save(newMessage);
  }
}

export const messageService = new MessageService();

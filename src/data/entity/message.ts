import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user";
import { Chat } from "./chat";

@Entity()
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @Column()
  date: Date;

  @ManyToOne(() => User)
  user: User;

  @ManyToOne(() => Chat, (chat) => chat.messages, { cascade: true })
  chat: Chat;
}

import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Chat } from "./chat.entity";
import { User } from "./user.entity";

@Entity()
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar")
  content: string;

  @Column("date", { default: new Date() })
  date: Date;

  @ManyToOne(() => User)
  user: User;

  @ManyToOne(() => Chat, (chat) => chat.messages, { cascade: true })
  chat: Chat;
}

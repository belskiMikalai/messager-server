import {
  Column,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Message } from "./message";
import { User } from "./user";

@Entity()
export class Chat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Message, (message) => message.chat, { onDelete: "SET NULL" })
  messages: Message[];

  @ManyToMany(() => User, (user) => user.chats)
  users: User[];
}

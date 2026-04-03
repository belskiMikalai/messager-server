import {
  Column,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Message } from "./message.entity";
import { User } from "./user.entity";

@Entity()
export class Chat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar")
  name: string;

  @OneToMany(() => Message, (message) => message.chat, { onDelete: "SET NULL" })
  messages: Message[];

  @ManyToMany(() => User, (user) => user.chats)
  users: User[];
}

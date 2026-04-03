import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Chat } from "./chat.entity";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar")
  name: string;

  @Column("varchar")
  password: string;

  @ManyToMany(() => Chat, (chat) => chat.users)
  @JoinColumn()
  chats: Chat[];
}

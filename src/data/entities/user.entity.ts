import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Chat } from "./chat.entity";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar", { unique: true })
  name: string;

  @Column("varchar")
  password: string;

  @Column("varchar", { unique: true })
  email: string;

  @ManyToMany(() => Chat, (chat) => chat.users, { cascade: true })
  @JoinTable()
  chats: Chat[];
}

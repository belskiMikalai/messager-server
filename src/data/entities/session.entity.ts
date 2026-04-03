import {
  Column,
  Entity,
  JoinTable,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Session {
  @PrimaryGeneratedColumn("uuid")
  uuid: string;

  @OneToOne(() => User)
  @JoinTable()
  user: User;

  @Column("date", { default: new Date() })
  createdAt: Date;

  @Column("date")
  expiresAt: Date;
}

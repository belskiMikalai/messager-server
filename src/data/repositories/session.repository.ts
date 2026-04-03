import { dataSource } from "../data-source";
import { Session } from "../entities/session.entity";

export const sessionRepositroy = dataSource.getRepository(Session);

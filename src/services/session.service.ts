import { Session } from "../data/entities/session.entity";
import { User } from "../data/entities/user.entity";
import { sessionRepositroy } from "../data/repositories/session.repository";
import {
  NotFoundError,
  UnatuorizedError,
} from "../server/middleware/error.models";

const SESSION_TTL = 30 * 24 * 60 * 60;

class SessionService {
  async findOne(uuid: string): Promise<Session> {
    const session = await sessionRepositroy.findOne({
      where: { uuid },
      relations: [
        "user",
        "user.chats",
        "user.chats.messages",
        "user.chats.users",
      ],
    });

    if (!session) {
      throw new NotFoundError();
    }

    return session;
  }

  async findOneByUser(user: User): Promise<Session> {
    const session = await sessionRepositroy.findOne({
      where: { user: { id: user.id } },
      relations: ["user"],
    });

    if (!session) {
      throw new NotFoundError();
    }

    return session;
  }

  async createOne(user: User): Promise<Session> {
    const now = new Date();
    const session = new Session();
    session.user = user;
    session.expiresAt = new Date(now.getTime() + SESSION_TTL);

    const { identifiers } = await sessionRepositroy
      .createQueryBuilder()
      .insert()
      .values(session)
      .orIgnore()
      .execute();

    try {
      if (identifiers.length > 0 && identifiers[0] !== undefined) {
        const created = await this.findOne(identifiers[0].uuid as string);

        return created;
      }

      return this.findOneByUser(user);
    } catch (error) {
      throw new UnatuorizedError("Invalid credantials");
    }
  }

  async validate(session: Session): Promise<boolean> {
    const now = new Date();

    if (now.getTime() > session.expiresAt.getTime()) {
      await sessionRepositroy.delete(session);

      return false;
    }

    return true;
  }

  async renew(uuid: string): Promise<Session> {
    const session = await this.findOne(uuid);
    const isValid = await this.validate(session);

    if (isValid) {
      const now = new Date();
      session.expiresAt = new Date(now.getTime() + SESSION_TTL);
      return sessionRepositroy.save(session);
    }

    throw new UnatuorizedError("Your session has expired");
  }
}

export const sessionService = new SessionService();

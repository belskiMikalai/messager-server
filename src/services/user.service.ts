import { RegisterDto } from "../data/dto/auth.dto";
import { User } from "../data/entities/user.entity";
import { userRepository } from "../data/repositories/user.repository";
import {
  BadRequestError,
  NotFoundError,
  UnatuorizedError,
} from "../server/middleware/error.models";

class UserService {
  findAllByName(name: string): Promise<User[]> {
    return userRepository.findBy({ name });
  }

  async findOne(id: number): Promise<User> {
    const user = await userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundError();
    }

    return user;
  }

  async findOneByName(name: string): Promise<User> {
    const user = await userRepository.findOneBy({ name });

    if (!user) throw new UnatuorizedError("Invalid credantials");

    return user;
  }

  createOne({ name, password, email }: RegisterDto): Promise<User> {
    const newUser = new User();
    newUser.name = name;
    newUser.password = password;
    newUser.email = email;

    try {
      return userRepository.save(newUser);
    } catch (error) {
      throw new BadRequestError("user with the same name/email exists!");
    }
  }
}

export const userService = new UserService();

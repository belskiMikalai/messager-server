import { User } from "../data/entities/user.entity";
import { userRepository } from "../data/repositories/user.repository";

class UserService {
  createOne(name: string, password: string): Promise<User> {
    const newUser = new User();
    newUser.name = name;
    newUser.password = password;

    return userRepository.save(newUser);
  }
}

export const userService = new UserService();

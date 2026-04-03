import * as bcrypt from "bcrypt";
import { RegisterDto, SignInDto } from "../data/dto/auth.dto";
import { Session } from "../data/entities/session.entity";
import { UnatuorizedError } from "../server/middleware/error.models";
import { sessionService } from "./session.service";
import { userService } from "./user.service";

class AuthService {
  async signIn({ login, password }: SignInDto): Promise<Session> {
    const user = await userService.findOneByName(login);

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      throw new UnatuorizedError("Invalid credentals");
    }

    return sessionService.createOne(user);
  }

  async regiseter(registerDto: RegisterDto): Promise<Session> {
    const saltRounds = 10;

    registerDto.password = await bcrypt.hash(registerDto.password, saltRounds);

    const user = await userService.createOne(registerDto);
    return await sessionService.createOne(user);
  }
}

export const authService = new AuthService();

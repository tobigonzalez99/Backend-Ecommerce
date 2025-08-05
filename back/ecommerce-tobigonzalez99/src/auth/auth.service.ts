import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto, loginDto } from 'src/users/dtos/user.dto';
import { Users } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(credentials: loginDto) {
    const findUser: Users | null = await this.usersRepository.findOneBy({
      email: credentials.email,
    });
    if (!findUser) throw new BadRequestException('Credenciales incorrectas');
    if (!credentials.password) {
      throw new BadRequestException('Credenciales incorrectas');
    }
    const passwordMatch = await bcrypt.compare(
      credentials.password,
      findUser.password,
    );
    if (!passwordMatch)
      throw new BadRequestException('Credenciales incorrectas');
    const payload = {
      id: findUser.id,
      email: findUser.email,
      isAdmin: findUser.isAdmin,
    };
    const token = this.jwtService.sign(payload);
    return token;
  }
  async createUser(user: CreateUserDto) {
    const findUser = await this.usersRepository.findOneBy({
      email: user.email,
    });
    if (findUser) {
      throw new BadRequestException('El usuario ya existe');
    }
    const hasedPassword = await bcrypt.hash(user.password, 10);
    const newUser = await this.usersRepository.save({
      ...user,
      password: hasedPassword,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }
}

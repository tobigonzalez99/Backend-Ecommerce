import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}
  async getUsers(page: number, limit: number): Promise<Users[]> {
    let users = await this.usersRepository.find();
    const start = (page - 1) * limit;
    const end = start + limit;
    users = users.slice(start, end);
    return users;
  }
}

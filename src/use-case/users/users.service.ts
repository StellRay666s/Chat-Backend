import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create({ login, password }: CreateUserDto) {
    try {
      const match = await this.userRepo.findOne({ where: { login } });

      if (match) throw Error(`User with login ${login} exist`);

      const newUser = this.userRepo.create({
        login,
        passwordHash: password,
      });
      return await this.userRepo.save(newUser);
    } catch (err: any) {
      throw Error(`Error with create user:${err}`);
    }
  }

  findByIds(ids: string[]) {
    return this.userRepo.find({ where: { uuId: In(ids) } });
  }

  findOne(id: string) {
    return this.userRepo.findOne({ where: { uuId: id } });
  }

  findWithRooms(uuId: string) {
    return this.userRepo.findOne({
      where: { uuId: uuId },
      relations: ['rooms'],
    });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}

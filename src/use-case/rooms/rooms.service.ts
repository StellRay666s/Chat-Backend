import { Injectable } from '@nestjs/common';
import {
  AddUserInRoomDto,
  CreateMessageForRoom,
  CreateRoomDto,
} from './dto/create-room.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Room } from './entities/room.entity';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { MessagesService } from '../messages/messages.service';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepo: Repository<Room>,
    private readonly userService: UsersService,
    private readonly messageService: MessagesService,
  ) {}

  async create({ name, uuId }: CreateRoomDto) {
    try {
      const newRoom = this.roomRepo.create({ name });
      const user = await this.userService.findOne(uuId);
      if (user) newRoom.users = [user];
      return await this.roomRepo.save(newRoom);
    } catch (err: any) {
      throw Error(err);
    }
  }

  async addUser(dto: AddUserInRoomDto) {
    try {
      const room = await this.roomRepo.findOne({
        where: { uuId: dto.roomId },
        relations: ['users'],
      });
      if (!room) throw Error('Room not found');
      const users = await this.userService.findByIds(dto.uuIds);
      room?.users.push(...users);
      return await this.roomRepo.save(room);
    } catch (err: any) {
      throw Error(err);
    }
  }

  async getRoomsByUserId(uuId: string) {
    try {
      const rooms = await this.roomRepo
        .createQueryBuilder('room')
        .innerJoin('room.users', 'user', 'user.uuId = :uuId', { uuId })
        .leftJoin('room.messages', 'messages')
        .addSelect('messages.uuId')
        .addSelect('messages.content')
        .addSelect('messages."createdAt"')
        .orderBy('messages."createdAt"', 'DESC')
        .getMany();

      rooms.forEach((room) => {
        room.messages = room.messages.length ? [room.messages[0]] : [];
      });

      return rooms.map((room) => {
        return {
          uuId: room.uuId,
          name: room.name,
          message: room.messages[0].content,
        };
      });
    } catch (err: any) {
      throw Error(err);
    }
  }

  async getMessagesFromRoom(roomId: string) {
    const room = await this.roomRepo.findOne({
      where: { uuId: roomId },
      relations: ['messages', 'messages.user', 'users'],
    });

    return room?.messages ?? [];
  }

  async createMessageForRoom(dto: CreateMessageForRoom) {
    try {
      const room = await this.roomRepo.findOne({
        where: { uuId: dto.roomId },
        relations: ['messages'],
      });
      if (!room) throw Error('Room not found');
      const user = await this.userService.findOne(dto.userId);
      if (!user) throw Error('User not found');
      const message = this.messageService.create(dto.text, user, room);
      return await this.messageService.save(message);
    } catch (err: any) {
      throw Error(err);
    }
  }
}

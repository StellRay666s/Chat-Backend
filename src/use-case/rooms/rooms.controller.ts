import { Controller, Post, Body, Get } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import {
  AddUserInRoomDto,
  CreateMessageForRoom,
  CreateRoomDto,
  GetRoomMeessagesDto,
  GetUserRoomsDto,
} from './dto/create-room.dto';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  create(@Body() createRoomDto: CreateRoomDto) {
    return this.roomsService.create(createRoomDto);
  }

  @Post('add-user')
  addUser(@Body() addUserInRoomDto: AddUserInRoomDto) {
    return this.roomsService.addUser(addUserInRoomDto);
  }

  @Post('message')
  createMessage(@Body() createMessageForRoom: CreateMessageForRoom) {
    return this.roomsService.createMessageForRoom(createMessageForRoom);
  }

  @Get('messages')
  getRoomMessages(@Body() getMessagesForRoom: GetRoomMeessagesDto) {
    return this.roomsService.getMessagesFromRoom(getMessagesForRoom.uuId);
  }

  @Get()
  getRoomsByUserId(@Body() dto: GetUserRoomsDto) {
    return this.roomsService.getRoomsByUserId(dto.uuId);
  }
}

/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MessagesModule } from './messages/messages.module';
import { RoomsModule } from './rooms/rooms.module';

@Module({
  imports: [UsersModule, MessagesModule, RoomsModule],
  controllers: [],
  providers: [],
})
export class UseCaseModule {}

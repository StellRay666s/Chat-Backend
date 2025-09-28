import { RoomsGateway } from './use-case/rooms/rooms.gateway';
import { UseCaseModule } from './use-case/use-case.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './use-case/users/entities/user.entity';
import { Message } from './use-case/messages/entities/message.entity';
import { Room } from './use-case/rooms/entities/room.entity';

@Module({
  imports: [
    UseCaseModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5435,
      username: 'postgres',
      password: 'root',
      database: 'chat',
      entities: [User, Message, Room],
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

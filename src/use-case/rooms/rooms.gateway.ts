import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import {
  CreateMessageForRoom,
  GetRoomMeessagesDto,
} from './dto/create-room.dto';
import { RoomsService } from './rooms.service';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:4200'],
    credentials: true,
  },
})
export class RoomsGateway
  implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit
{
  constructor(private readonly roomsService: RoomsService) {}
  @WebSocketServer()
  server: Server;

  async handleConnection(client: Socket) {
    const uuId = client.handshake.query.uuId;
    if (uuId) {
      const rooms = await this.roomsService.getRoomsByUserId(uuId as string);
      for (const room of rooms) {
        await client.join(room.uuId);
      }

      client.emit('rooms', rooms);
    }
  }

  @SubscribeMessage('messages')
  async getRoomMessages(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: GetRoomMeessagesDto,
  ) {
    const message = await this.roomsService.getMessagesFromRoom(data.uuId);
    client.emit('messageList', message);
  }

  @SubscribeMessage('message')
  async message(
    @ConnectedSocket() client: Socket,
    @MessageBody() dto: CreateMessageForRoom,
  ) {
    const message = await this.roomsService.createMessageForRoom(dto);
    this.server.to(dto.roomId).emit('message', message);
    this.server.to(dto.roomId).emit('updateClient', {
      messagePlate: {
        name: message.room.name,
        message: message.content,
        uuId: dto.roomId,
      },
      message: message,
    });
  }

  handleDisconnect(client: any) {
    console.log('User disconnected');
  }

  afterInit(server: any) {
    console.log('Socket is live');
  }
}

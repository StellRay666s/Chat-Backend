export class CreateRoomDto {
  name: string;
  uuId: string;
}

export class CreateMessageForRoom {
  text: string;
  roomId: string;
  userId: string;
}

export class AddUserInRoomDto {
  roomId: string;
  uuIds: string[];
}

export class GetUserRoomsDto {
  uuId: string;
}

export class GetRoomMeessagesDto {
  uuId: string;
}

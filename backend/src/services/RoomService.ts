import { Room } from "../models/Room";
import { User } from "../models/User";

export default class RoomService {
  static async createRoom(room: any) {
    return await Room.create(room);
  }

  static async findRoomById(id: number) {
    return await Room.findOne({ where: { id } });
  }

  static async findUsersInRoom(roomId: number) {
    return await Room.findAll({
      where: { id: roomId },
      include: {
        model: User,
        through: { attributes: [] },
      },
    });
  }
  static async getAllRooms() {
    return await Room.findAll();
  }
}

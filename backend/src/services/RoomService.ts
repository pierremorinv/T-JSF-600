import db from "../models";

const User = db.User
const Room = db.Room

export default class RoomService {
  static async createRoom(room: any) {
    return await Room.create(room);
  }

  static async findRoomById(id: number) {
    return await Room.findOne({ where: { id } });
  }

  static async findRoomByName(name: string) {
    return await Room.findOne({ where: { name } });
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

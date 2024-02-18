// MessageService.ts
import db from "../models";

const User = db.User;
const Room = db.Room;
const Message = db.Message;

export default class MessageService {
  static async createMessage(message: any) {
    console.log("message", message);
    return await Message.create(message);
  }

  static async findMessagesByUserId(userId: number) {
    return await Message.findAll({ where: { userId } });
  }

  static async findMessagesByRoomId(roomId: number) {
    return await Message.findAll({ where: { roomId } });
  }
  static async getAllMessages() {
    return await Message.findAll();
  }
}

// MessageService.ts
import { Message } from "../models/Message";
import { User } from "../models/User";
import { Room } from "../models/Room";

export default class MessageService {
  static async createMessage(message: any) {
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

// MessageService.ts
import db from "../models";

const User = db.User;
const Room = db.Room;
const MessagePrivate = db.MessagePrivate;

export default class MessageServicePrivate {
  static async createMessage(message: any) {
    console.log("createMessage");
    console.log(message);
    return await MessagePrivate.create(message);
  }

  static async findMessagesByUserId(userId: number) {
    return await MessagePrivate.findAll({ where: { userId } });
  }

  static async getAllMessages() {
    return await MessagePrivate.findAll();
  }
}

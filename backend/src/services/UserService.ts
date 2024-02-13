import { User } from "../models/User";
import { Room } from "../models/Room";

export default class UserService {
  static async findUserByName(username: string) {
    return await User.findOne({ where: { username } });
  }

  static async findUserById(id: number) {
    return await User.findOne({ where: { id } });
  }

  static async createUser(user: any) {
    return await User.create(user);
  }

  static async deleteUserById(id: number) {
    const user = await User.findOne({ where: { id } });
    if (user) {
      await user.destroy();
    }
  }
  static async findRoomsByUserId(userId: number) {
    const user = await User.findByPk(userId, { include: ["Rooms"] });
    return user?.Rooms;
  }

  static async findUsersByRoom(roomId: number) {
    return await User.findAll({
      include: {
        model: Room,
        where: { id: roomId },
        through: { attributes: [] }, // This will skip the UserRooms table in the output
      },
    });
  }
  static async getAllUsers() {
    return await User.findAll();
  }
}

import User from "../interfaces/User";
import db from "../models";

export default class UserService {
  
  static async findUserByName(username: string) {
    if (!username) {
      throw new Error('Username is not defined');
    }
    console.log("findUserByName");
    console.log(db.User);
    return await db.User.findOne({ where: { username } });
  }

  static async findUserById(id: string) {
    return await db.User.findOne({ where: { id } });
  }

  static async createUser(user: User) {
    console.log("createUser");
    console.log(user); 
    return await db.User.create(user);
  }

  static async deleteUserById(id: number) {
    const user = await db.User.findOne({ where: { id } });
    if (user) {
      await user.destroy();
    }
  }
  static async findRoomsByUserId(userId: number) {
    const user = await db.User.findByPk(userId, { include: ["Rooms"] });
    return user?.Rooms;
  }

  /*static async findUsersByRoom(roomId: number) {
    return await db.User.findAll({
      include: {
        model: Room,
        where: { id: roomId },
        through: { attributes: [] }, // This will skip the UserRooms table in the output
      },
    });
  }*/
  static async getAllUsers() {
    return await db.User.findAll();
  }
}

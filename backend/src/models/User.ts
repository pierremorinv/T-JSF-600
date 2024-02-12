import { Model, Optional } from "sequelize";
import { Message } from "./Message";
import { Room } from "./Room";

interface UserAttributes {
  id: number;
  date: Date;
  username: string;
}

interface UserCreationAttributes extends Optional<UserAttributes, "id"> {}

class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public date!: Date;
  public username!: string;
}
module.exports = (sequelize: any, DataTypes: any) => {
  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "users",
      sequelize,
    }
  );
};
User.hasMany(Message, { as: "Messages", foreignKey: "userId" });
Message.belongsTo(User, { as: "User", foreignKey: "userId" });

User.belongsToMany(Room, { through: "UserRooms", as: "Rooms" });
Room.belongsToMany(User, { through: "UserRooms", as: "Users" });

export { User };

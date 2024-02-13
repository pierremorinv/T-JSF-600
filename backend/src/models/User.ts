import {
  Model,
  Optional,
  DataTypes,
  BelongsToMany,
  Sequelize,
} from "sequelize";
import { Message } from "./Message";
import { Room } from "./Room";

interface UserAttributes {
  id: number;
  date: Date;
  username: string;
  Rooms?: Room[]; // Et cette ligne
}

interface UserCreationAttributes extends Optional<UserAttributes, "id"> {}

class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public date!: Date;
  public username!: string;
  public Rooms?: Room[];
}

const initializeUser = (sequelize: Sequelize) => {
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

const associateUser = () => {
  User.hasMany(Message, { as: "Messages", foreignKey: "userId" });
  User.belongsToMany(Room, { through: "UserRooms", as: "Rooms" });
};

export { User, initializeUser, associateUser };

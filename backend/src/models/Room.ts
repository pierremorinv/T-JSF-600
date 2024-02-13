import {
  Model,
  Optional,
  DataTypes,
  BelongsToMany,
  Sequelize,
} from "sequelize";
import { User } from "./User";

interface RoomAttributes {
  id: number;
  date: Date;
  name: string;
}

interface RoomCreationAttributes extends Optional<RoomAttributes, "id"> {}

class Room
  extends Model<RoomAttributes, RoomCreationAttributes>
  implements RoomAttributes
{
  public id!: number;
  public date!: Date;
  public name!: string;
}

const initializeRoom = (sequelize: Sequelize) => {
  Room.init(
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
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "rooms",
      sequelize,
    }
  );
};

const associateRoom = () => {
  Room.belongsToMany(User, { through: "UserRooms", as: "Users" });
};

export { Room, initializeRoom, associateRoom };

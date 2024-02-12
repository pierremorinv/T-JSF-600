import { Model, Optional } from "sequelize";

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
module.exports = (sequelize: any, DataTypes: any) => {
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

export { Room };

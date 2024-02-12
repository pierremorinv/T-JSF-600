import { Model, Optional } from "sequelize";

interface MessageAttributes {
  id: number;
  date: Date;
  text: string;
}

interface MessageCreationAttributes extends Optional<MessageAttributes, "id"> {}

class Message
  extends Model<MessageAttributes, MessageCreationAttributes>
  implements MessageAttributes
{
  public id!: number;
  public date!: Date;
  public text!: string;
}
module.exports = (sequelize: any, DataTypes: any) => {
  Message.init(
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
      text: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "messages",
      sequelize,
    }
  );
};
export { Message };

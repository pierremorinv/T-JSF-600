import { Model, Optional } from "sequelize";

interface MessageAttributes {
  id: number;
  date: Date;
  text: string;
  userId: number; // Ajout de la clé étrangère userId
  roomId: number; // Ajout de la clé étrangère roomId
}

interface MessageCreationAttributes extends Optional<MessageAttributes, "id"> {}

class Message
  extends Model<MessageAttributes, MessageCreationAttributes>
  implements MessageAttributes
{
  public id!: number;
  public date!: Date;
  public text!: string;
  public userId!: number; // Ajout de la clé étrangère userId
  public roomId!: number; // Ajout de la clé étrangère roomId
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
      userId: {
        // Ajout de la clé étrangère userId
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      roomId: {
        // Ajout de la clé étrangère roomId
        type: DataTypes.INTEGER,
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

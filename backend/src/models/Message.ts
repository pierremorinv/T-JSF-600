'use strict';

import {
  Model
} from 'sequelize';

export interface MessageAttributes {
  id: number;
  date: Date;
  text: string;
  userId: number;
  roomId: number;
}

const Message = (sequelize: any, DataTypes: any) => {
  class Message extends Model<MessageAttributes> 
  implements MessageAttributes {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    id!: number;
    date!: Date;
    text!: string;
    userId!: number;
    roomId!: number;
    static associate(models: any) {
      // define association here
      Message.belongsTo(models.User, { as: "User", foreignKey: "userId" });
      Message.belongsTo(models.Room, { as: "Room", foreignKey: "roomId" });
    }
  };
  Message.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    text: {
      type: DataTypes.STRING,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    roomId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName : 'messages',
    modelName: 'Message',
  });
  return Message;
};

module.exports = Message;
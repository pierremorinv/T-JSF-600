'use strict';

import {
  Model
} from 'sequelize';

export interface MessageAttributes {
  id: number;
  date: Date;
  text: string;
  userId: string;
  userIdDest: string;
}

const MessagePrivate = (sequelize: any, DataTypes: any) => {
  class MessagePrivate extends Model<MessageAttributes> 
  implements MessageAttributes {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    id!: number;
    date!: Date;
    text!: string;
    userId!: string;
    userIdDest!: string;
    static associate(models: any) {
      // define association here
      MessagePrivate.belongsTo(models.User, { as: "User", foreignKey: "userId" });
    }
  };
  MessagePrivate.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true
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
      type: DataTypes.STRING,
      allowNull: false
    },
    userIdDest: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    tableName : 'messagesPrivate',
    modelName: 'MessagePrivate',
  });
  return MessagePrivate;
};

module.exports = MessagePrivate;
'use strict';

import {
  Model
} from 'sequelize';

export interface RoomAttributes {
  id: number;
  name: string;
  date: Date;
}

const Room = (sequelize: any, DataTypes: any) => {
  class Room extends Model<RoomAttributes> 
  implements RoomAttributes {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    id!: number;
    name!: string;
    date!: Date;
    static associate(models: any) {
      // define association here
      Room.belongsToMany(models.User, { through: "UserRooms", as: "Users" });
    }
  };
  Room.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,  
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    tableName : 'rooms',
    modelName: 'Room',
  });
  return Room;
};

module.exports = Room;
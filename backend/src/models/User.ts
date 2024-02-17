'use strict';

import {
  Model, UUIDV4
} from 'sequelize';

export interface UserAttributes {
  id: string;
  username: string;
  date: Date;
}

const User = (sequelize: any, DataTypes: any) => {
  class User extends Model<UserAttributes> 
  implements UserAttributes {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    id!: string;
    username!: string;
    date!: Date;
    static associate(models: any) {
      // define association here
      User.hasMany(models.Message, { as: "Messages", foreignKey: "userId" });
      User.hasMany(models.MessagePrivate, {as : "MessagePrivate", foreignKey: 'userId' });
      User.belongsToMany(models.Room, { through: "UserRooms", as: "Rooms" });
    }
  };
  User.init({
    id: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true
    },
    username: {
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
    tableName : 'users',
    modelName: 'User',
  });
  return User;
};


module.exports = User;
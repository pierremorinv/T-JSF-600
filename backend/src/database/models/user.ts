import { Sequelize, DataTypes } from "sequelize";
import { sequelize } from "../sequelize";
import { Message } from "./message";
import { Room } from "./room";

const User = sequelize.define(
  "user",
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
    password: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  { tableName: "users" }
);

// Define associations
User.hasMany(Message, { as: "Messages", foreignKey: "userId" });
Message.belongsTo(User, { as: "User", foreignKey: "userId" });

User.belongsToMany(Room, { through: "UserRooms", as: "Rooms" });
Room.belongsToMany(User, { through: "UserRooms", as: "Users" });

export { User };

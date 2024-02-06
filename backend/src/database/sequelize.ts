import { Sequelize } from "sequelize";
import { User } from "./models/user";
import { Room } from "./models/room";
import { Message } from "./models/message";

const sequelize = new Sequelize("database", "root", "Tktpoulette33.", {
  host: "localhost",
  dialect: "mysql",
  dialectOptions: {
    timezone: "Etc/GMT-2",
  },
  logging: false,
});

const initDb = async () => {
  try {
    await sequelize.sync();
    console.log("La base de donnée a bien été initialisée !");
  } catch (error) {
    console.error("Error initializing database: ", error);
  }
};

export { initDb, User, Room, Message, sequelize };

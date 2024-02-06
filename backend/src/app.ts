import { Application } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import express from "express";
import { v4 } from "uuid";
import { initDb, sequelize } from "./database/sequelize"; // Importez initDb

/* initialisation de la class app qui va contenir le express normalement plus besoin de toucher */
class App {
  public app: Application; // public app: express.Application type application

  constructor() {
    this.app = express();
    this.setConfig();
    this.initDatabase();
  }
  private async initDatabase() {
    try {
      await initDb();
      console.log("Database initialized successfully");
    } catch (error) {
      console.error("Error initializing database: ", error);
    }
  }
  private setConfig() {
    // Allows us to receive requests with data in json format
    this.app.use(bodyParser.json({ limit: "50mb" }));
    // Allows us to receive requests with data in x-www-form-urlencoded format
    this.app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
    // Enables cors
    this.app.use(cors());
    // Disable caching
    this.app.use((req, res, next) => {
      res.set("Cache-Control", "no-store");
      next();
    });
    /** Log the request */
    this.app.use((req, res, next) => {
      console.log("app use");
      console.info(
        `METHOD: [${req.method}] - URL: [${req.url}] - IP: [${req.socket.remoteAddress}]`
      );

      res.on("finish", () => {
        console.info(
          `METHOD: [${req.method}] - URL: [${req.url}] - STATUS: [${res.statusCode}] - IP: [${req.socket.remoteAddress}]`
        );
      });
      next();
    });

    /** Healthcheck */
    this.app.get("/ping", (req, res, next) => {
      return res.status(200).json({ hello: "world!" });
    });
  }
}

export default new App().app;

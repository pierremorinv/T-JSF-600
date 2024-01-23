const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const routes = require('./app/routes/routes');
const process = require("process")
// Ici on importe le sequelize mais pas le sequelize générale celle définit et configuré par nous meme dans database
const { sequelize } = require('./app/database/models');
require('dotenv').config();

// Fin des importations =================================
const app = express();
app.use(cors({ origin: '*' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Définir les routes
app.use("/api", routes);

sequelize.authenticate() 
  .then(async () => {
    console.log('Database connecté');
  })
  .catch(error => {
    console.error('Error synchronizing database:', error);
  });

// Exportez l'application
module.exports = app;

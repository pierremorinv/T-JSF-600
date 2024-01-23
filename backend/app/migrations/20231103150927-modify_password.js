'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('Users', 'password', {
      type: Sequelize.STRING,
      allowNull: false,
      validate: {
        len: [1, 100]
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('votre_table', 'password', {
      type: Sequelize.STRING,
      allowNull: false
    });
  }
};
